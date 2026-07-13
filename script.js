/* =========================================================
   RANI FOODS — data + rendering logic
   Acts as the site's "backend": one source-of-truth menu
   array drives category sections, filters, pricing and
   discount math. Swap this array for an API response later
   without touching the HTML.
   ========================================================= */

(function () {
  "use strict";

  /** @typedef {{id:string,name:string,price:number,discount:number,veg:boolean,note:string,img:string}} FoodItem */
  /** @typedef {{id:string,label:string,items:FoodItem[]}} Category */

  /** @type {Category[]} */
  const MENU = [
    {
      id: "pizza",
      label: "Pizza",
      items: [
        img("Cheese Corn Pizza", 249, 0, true, "wood-fired, sweet corn & mozzarella", "pizza,cheese", 1),
        img("Veg Pizza", 229, 0, true, "garden vegetables, herb tomato base", "pizza,vegetable", 2),
        img("BBQ Chicken Pizza", 329, 20, false, "smoked BBQ chicken, red onion", "pizza,bbqchicken", 3),
        img("Chicken Tikka Pizza", 319, 0, false, "tandoori chicken tikka, mint drizzle", "pizza,chicken", 4),
        img("Peri Peri Chicken Pizza", 339, 25, false, "fiery peri peri chicken, bell pepper", "pizza,peripiri", 5),
        img("Paneer Pizza", 269, 0, true, "cottage cheese, capsicum, oregano", "pizza,paneer", 6),
        img("Mayuri Special Pizza", 399, 35, false, "the house signature, loaded", "pizza,special", 7),
      ],
    },
    {
      id: "biriyani",
      label: "Biriyani",
      items: [
        img("Mayuri Chicken Biriyani", 159, 0, false, "dum-cooked, small / large", "chickenbiryani", 8),
        img("Mayuri Mutton Biriyani", 219, 20, false, "slow-braised mutton, small / large", "muttonbiryani", 9),
      ],
    },
    {
      id: "drinks",
      label: "Cold Drinks & Sodas",
      items: [
        img("Cold Drinks", 35, 0, true, "chilled soft drink", "soda,bottle", 10),
        img("Masala Cold Drinks", 75, 0, true, "spiced masala cola", "masalasoda", 11),
        img("Mint Cold Drinks", 75, 0, true, "fresh mint infused cola", "mintdrink", 12),
        img("Fresh Lime Soda", 69, 0, true, "lime, soda, a pinch of salt", "limesoda", 13),
        img("Sweet Lime Soda", 69, 0, true, "lime, soda, house syrup", "sweetlimesoda", 14),
      ],
    },
    {
      id: "bread",
      label: "Roti / Naan / Kulcha",
      items: [
        img("Tandoori Roti", 25, 0, true, "whole wheat, clay-oven charred", "tandooriroti", 15),
        img("Tandoori Butter Roti", 35, 0, true, "brushed with white butter", "butterroti", 16),
        img("Plain Naan", 45, 0, true, "soft leavened flatbread", "naan,bread", 17),
        img("Butter Naan", 55, 0, true, "finished with butter", "butternaan", 18),
        img("Garlic Naan", 90, 0, true, "roasted garlic & coriander", "garlicnaan", 19),
        img("Cheese Naan", 90, 0, true, "molten cheese stuffed", "cheesenaan", 20),
      ],
    },
    {
      id: "fish",
      label: "Fish",
      items: [
        img("Fish Fry", 129, 0, false, "1 pc, coastal spice crust", "fishfry", 21),
        img("Fish Finger", 229, 0, false, "6 pcs, crumb fried", "fishfinger", 22),
        img("Pan Fried Fish", 299, 20, false, "butter basted fillet", "panfriedfish", 23),
        img("Fish Orly", 299, 20, false, "batter fried, tartar sauce", "friedfish", 24),
        img("Golden Fried Prawn", 299, 25, false, "crisp golden batter", "friedprawn", 25),
        img("Pan Fried Prawn", 299, 25, false, "garlic butter prawns", "panfriedprawn", 26),
      ],
    },
    {
      id: "snacks-nonveg",
      label: "Snacks (Non-Veg)",
      items: [
        img("Chicken Pakora", 149, 0, false, "6 pcs, gram flour fritters", "chickenpakora", 27),
        img("Spicy Chicken Finger", 159, 0, false, "crumb fried, chilli glaze", "chickenfinger", 28),
        img("Crispy Chicken", 169, 0, false, "double fried, house spice", "crispychicken", 29),
        img("Chicken 65", 169, 0, false, "6 pcs, curry-leaf tempered", "chicken65", 30),
        img("Masala Lollipop", 199, 20, false, "6 pcs, frenched drumettes", "chickenlollipop", 31),
        img("BBQ Wings", 199, 25, false, "6 pcs, smoked BBQ glaze", "chickenwings", 32),
      ],
    },
    {
      id: "snacks-veg",
      label: "Snacks (Veg)",
      items: [
        img("Veg Assorted", 199, 0, true, "chef's mixed platter", "vegplatter", 33),
        img("Paneer Pakora", 159, 0, true, "6 pcs, gram flour fritters", "paneerpakora", 34),
        img("Paneer Hot Pan", 249, 20, true, "wok tossed, chilli garlic", "paneerdish", 35),
        img("Baby Corn Finger", 209, 0, true, "crumb fried baby corn", "babycornfry", 36),
        img("Crispy Chilli Babycorn", 209, 0, true, "wok tossed, soy chilli", "chillibabycorn", 37),
        img("Mushroom Calopina", 249, 20, true, "creamy chilli mushroom", "mushroomdish", 38),
      ],
    },
    {
      id: "nonveg",
      label: "Non-Veg",
      items: [
        img("Chilli Chicken", 179, 0, false, "dry / gravy, indo-chinese", "chillichicken", 39),
        img("Chicken Manchurian", 179, 0, false, "dry / gravy, soy garlic", "chickenmanchurian", 40),
        img("Chicken Hot Garlic", 179, 0, false, "dry / gravy, roasted garlic", "hotgarlicchicken", 41),
        img("Mongolian Chicken", 199, 20, false, "dry / gravy, sweet-spicy glaze", "mongolianchicken", 42),
        img("Green Chilli Chicken", 179, 0, false, "dry / gravy, coriander-chilli", "greenchillichicken", 43),
      ],
    },
  ];

  /** Small factory just to keep the table above readable */
  function img(name, price, discount, veg, note, keyword, lock) {
    return {
      id: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      name,
      price,
      discount,
      veg,
      note,
      img: `https://loremflickr.com/500/380/${keyword}/all?lock=${lock}`,
    };
  }

  const rupee = (n) =>
    "₹" + n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

  function discountedPrice(item) {
    if (!item.discount) return item.price;
    return Math.round(item.price * (1 - item.discount / 100));
  }

  /* ---------------- render menu ---------------- */

  function renderFilters() {
    const wrap = document.getElementById("menuFilters");
    const all = document.createElement("button");
    all.className = "filter-btn active";
    all.type = "button";
    all.textContent = "All";
    all.dataset.filter = "all";
    wrap.appendChild(all);

    MENU.forEach((cat) => {
      const btn = document.createElement("button");
      btn.className = "filter-btn";
      btn.type = "button";
      btn.textContent = cat.label;
      btn.dataset.filter = cat.id;
      wrap.appendChild(btn);
    });

    wrap.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;
      wrap.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      applyFilter(btn.dataset.filter);
    });
  }

  function renderMenu() {
    const grid = document.getElementById("menuGrid");
    grid.innerHTML = "";

    MENU.forEach((cat) => {
      const block = document.createElement("div");
      block.className = "category-block";
      block.dataset.category = cat.id;

      block.innerHTML = `
        <div class="category-title">
          <h3>${cat.label}</h3>
          <span>${cat.items.length} dishes</span>
        </div>
        <div class="card-grid"></div>
      `;

      const cardGrid = block.querySelector(".card-grid");
      cat.items.forEach((item) => cardGrid.appendChild(renderCard(item)));
      grid.appendChild(block);
    });
  }

  function renderCard(item) {
    const card = document.createElement("article");
    card.className = "food-card";

    const finalPrice = discountedPrice(item);
    const dietClass = item.veg ? "veg" : "nonveg";
    const dietLabel = item.veg ? "Veg" : "Non-Veg";

    card.innerHTML = `
      <div class="food-media">
        <img src="${item.img}" alt="${item.name}" loading="lazy">
        <span class="diet-dot ${dietClass}" title="${dietLabel}"></span>
        ${item.discount ? `<span class="discount-badge">${item.discount}% OFF</span>` : ""}
      </div>
      <div class="food-body">
        <h4>${item.name}</h4>
        <p class="food-note">${item.note}</p>
        <div class="price-row">
          <span class="price-now">${rupee(finalPrice)}</span>
          ${item.discount ? `<span class="price-was">${rupee(item.price)}</span>` : ""}
        </div>
      </div>
    `;
    return card;
  }

  function applyFilter(filterId) {
    document.querySelectorAll(".category-block").forEach((block) => {
      const show = filterId === "all" || block.dataset.category === filterId;
      block.style.display = show ? "" : "none";
    });
  }

  /* ---------------- reservation form ---------------- */

  function initReservationForm() {
    const form = document.getElementById("reserveForm");
    const status = document.getElementById("formStatus");
    if (!form) return;

    const dateInput = document.getElementById("rdate");
    if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      if (!form.checkValidity()) {
        status.textContent = "Please fill every required field before confirming.";
        status.style.color = "var(--saffron)";
        form.reportValidity();
        return;
      }

      const data = Object.fromEntries(new FormData(form).entries());

      // Simulated booking call — swap for a real POST to your
      // reservations endpoint when one exists, e.g.:
      // fetch('/api/reservations', { method:'POST', body: JSON.stringify(data) })
      status.style.color = "var(--gold-soft)";
      status.textContent = `Thank you, ${data.rname.split(" ")[0]}. Your table for ${data.rguests} on ${data.rdate} at ${data.rtime} is pencilled in — we'll confirm shortly by phone.`;

      form.reset();
    });
  }

  /* ---------------- nav + misc ---------------- */

  function initNavToggle() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("mainNav");
    if (!toggle || !nav) return;

    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });

    nav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      })
    );
  }

  function initFooterYear() {
    const el = document.getElementById("year");
    if (el) el.textContent = new Date().getFullYear();
  }

  function initScrollReveal() {
    const items = document.querySelectorAll(".food-card, .location-card, .contact-card");
    if (!("IntersectionObserver" in window) || !items.length) return;

    items.forEach((el) => (el.style.opacity = "0"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.transition = "opacity .5s ease, transform .5s ease";
            entry.target.style.opacity = "1";
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    items.forEach((el) => io.observe(el));
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderFilters();
    renderMenu();
    initReservationForm();
    initNavToggle();
    initFooterYear();
    initScrollReveal();
  });
})();
