/* =========================================================
   Lebab — main.js  ·  vanilla interactions (no deps)
   ========================================================= */
(function () {
  "use strict";

  /* ---------- Image fallback (warm placeholder on load error) ---------- */
  document.addEventListener(
    "error",
    function (e) {
      var el = e.target;
      if (el && el.tagName === "IMG" && !el.dataset.fallbackApplied) {
        el.dataset.fallbackApplied = "1";
        el.style.background =
          "linear-gradient(135deg,#F3EBDD,#E8DAC2)";
        el.style.objectFit = "contain";
        el.style.padding = "12%";
        el.src =
          'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none" stroke="%23C2762A" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="22" cy="20" r="6"/><circle cx="42" cy="20" r="6"/><circle cx="13" cy="34" r="5"/><circle cx="51" cy="34" r="5"/><path d="M32 32c-7 0-13 6-13 12 0 5 4 8 13 8s13-3 13-8c0-6-6-12-13-12z"/></svg>';
      }
    },
    true
  );

  /* ---------- Mobile drawer ---------- */
  var burger = document.querySelector("[data-burger]");
  var drawer = document.querySelector("[data-drawer]");
  var backdrop = document.querySelector("[data-drawer-backdrop]");
  function closeDrawer() {
    if (drawer) drawer.classList.remove("open");
    if (backdrop) backdrop.classList.remove("open");
    document.body.style.overflow = "";
  }
  if (burger) {
    burger.addEventListener("click", function () {
      drawer.classList.add("open");
      backdrop.classList.add("open");
      document.body.style.overflow = "hidden";
    });
  }
  if (backdrop) backdrop.addEventListener("click", closeDrawer);
  document.querySelectorAll("[data-drawer-close]").forEach(function (b) {
    b.addEventListener("click", closeDrawer);
  });
  if (drawer)
    drawer.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeDrawer);
    });

  /* ---------- Currency selector ---------- */
  document.querySelectorAll("[data-currency]").forEach(function (wrap) {
    var btn = wrap.querySelector(".currency__btn");
    var label = wrap.querySelector("[data-currency-label]");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      wrap.classList.toggle("open");
    });
    wrap.querySelectorAll(".currency__menu button").forEach(function (opt) {
      opt.addEventListener("click", function () {
        label.textContent = opt.dataset.val;
        wrap.classList.remove("open");
      });
    });
  });
  document.addEventListener("click", function () {
    document
      .querySelectorAll("[data-currency].open")
      .forEach(function (w) {
        w.classList.remove("open");
      });
  });

  /* ---------- Accordions (FAQ + PDP) ---------- */
  document.querySelectorAll(".acc__q").forEach(function (q) {
    q.addEventListener("click", function () {
      var item = q.closest(".acc");
      var ans = item.querySelector(".acc__a");
      var isOpen = item.classList.contains("open");
      // close siblings within the same group
      var group = item.parentElement;
      group.querySelectorAll(".acc.open").forEach(function (other) {
        if (other !== item) {
          other.classList.remove("open");
          other.querySelector(".acc__a").style.maxHeight = null;
        }
      });
      if (isOpen) {
        item.classList.remove("open");
        ans.style.maxHeight = null;
      } else {
        item.classList.add("open");
        ans.style.maxHeight = ans.scrollHeight + "px";
      }
    });
  });

  /* ---------- Reviews carousel ---------- */
  var track = document.querySelector("[data-carousel-track]");
  if (track) {
    function cardStep() {
      var card = track.querySelector(".review-card");
      if (!card) return track.clientWidth;
      var gap = parseInt(getComputedStyle(track).gap) || 22;
      return card.offsetWidth + gap;
    }
    var prev = document.querySelector("[data-carousel-prev]");
    var next = document.querySelector("[data-carousel-next]");
    if (prev)
      prev.addEventListener("click", function () {
        track.scrollBy({ left: -cardStep(), behavior: "smooth" });
      });
    if (next)
      next.addEventListener("click", function () {
        track.scrollBy({ left: cardStep(), behavior: "smooth" });
      });
  }

  /* ---------- Email popup (once per session, in-memory) ---------- */
  var popup = document.querySelector("[data-popup]");
  if (popup && !window.__lebabPopupSeen) {
    var timer = setTimeout(function () {
      popup.classList.add("open");
      document.body.style.overflow = "hidden";
    }, 2600);
    function closePopup() {
      popup.classList.remove("open");
      document.body.style.overflow = "";
      window.__lebabPopupSeen = true;
      clearTimeout(timer);
    }
    popup.querySelectorAll("[data-popup-close]").forEach(function (b) {
      b.addEventListener("click", closePopup);
    });
    popup.addEventListener("click", function (e) {
      if (e.target === popup) closePopup();
    });
    var pform = popup.querySelector("form");
    if (pform)
      pform.addEventListener("submit", function (e) {
        e.preventDefault();
        var body = popup.querySelector(".popup__body");
        body.innerHTML =
          '<div style="text-align:center;padding:30px 0;"><div style="font-size:44px;margin-bottom:10px;">\uD83D\uDC36</div><h3>You\u2019re in!</h3><p>Check your inbox for your 10% welcome code. Welcome to the Lebab family.</p><button class="btn btn--primary" data-popup-close>Start shopping</button></div>';
        body
          .querySelector("[data-popup-close]")
          .addEventListener("click", closePopup);
      });
  }

  /* ---------- Newsletter / generic mock forms ---------- */
  document.querySelectorAll("[data-mock-form]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var btn = f.querySelector("button");
      if (btn) {
        var old = btn.textContent;
        btn.textContent = "Thanks! \u2713";
        btn.disabled = true;
        setTimeout(function () {
          btn.textContent = old;
          btn.disabled = false;
          f.reset();
        }, 2200);
      }
    });
  });

  /* ---------- Scroll-to-top ---------- */
  var topBtn = document.querySelector("[data-scrolltop]");
  if (topBtn) {
    window.addEventListener("scroll", function () {
      topBtn.classList.toggle("show", window.scrollY > 600);
    });
    topBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Add to cart (mock count) ---------- */
  var cartCounts = document.querySelectorAll("[data-cart-count]");
  function bumpCart(n) {
    cartCounts.forEach(function (c) {
      c.textContent = (parseInt(c.textContent || "0", 10) || 0) + (n || 1);
    });
  }
  document.querySelectorAll("[data-add-cart]").forEach(function (b) {
    b.addEventListener("click", function () {
      var qtyInput = document.querySelector("[data-qty]");
      var n =
        b.hasAttribute("data-add-qty") && qtyInput
          ? parseInt(qtyInput.value, 10) || 1
          : 1;
      bumpCart(n);
      var old = b.textContent;
      b.textContent = "Added \u2713";
      b.style.background = "var(--success)";
      setTimeout(function () {
        b.textContent = old;
        b.style.background = "";
      }, 1400);
    });
  });

  /* =======================================================
     PDP-only behaviours
     ======================================================= */

  /* gallery thumbnails */
  var mainImg = document.querySelector("[data-gallery-main]");
  if (mainImg) {
    document
      .querySelectorAll("[data-gallery-thumb]")
      .forEach(function (t) {
        t.addEventListener("click", function () {
          document
            .querySelectorAll("[data-gallery-thumb]")
            .forEach(function (x) {
              x.classList.remove("active");
            });
          t.classList.add("active");
          var img = t.querySelector("img");
          mainImg.src = img.src;
          mainImg.alt = img.alt;
        });
      });
  }

  /* variant swatches */
  document.querySelectorAll("[data-swatch]").forEach(function (s) {
    s.addEventListener("click", function () {
      document.querySelectorAll("[data-swatch]").forEach(function (x) {
        x.classList.remove("active");
      });
      s.classList.add("active");
      document.querySelectorAll("[data-variant-label]").forEach(function (l) {
        l.textContent = s.dataset.swatch;
      });
    });
  });

  /* quantity stepper */
  var qty = document.querySelector("[data-qty]");
  if (qty) {
    document.querySelector("[data-qty-dec]").addEventListener("click", function () {
      qty.value = Math.max(1, (parseInt(qty.value, 10) || 1) - 1);
    });
    document.querySelector("[data-qty-inc]").addEventListener("click", function () {
      qty.value = (parseInt(qty.value, 10) || 1) + 1;
    });
  }
})();
