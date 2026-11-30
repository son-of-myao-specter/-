/* ==========================================================================
   NOORY — Interactive Romantic Date & Digital Magazine Engine
   100% Local / Offline-Ready / RTL Arabic / Mobile-First
   ========================================================================== */

(() => {
  "use strict";

  const STORAGE_KEY = "NOORY_DIGITAL_DATE_STATE_V1";

  // ==========================================================================
  // DATA CATALOGS (Outfits, Waffles, Cute Store, Géant, Movies, Food, Flowers)
  // ==========================================================================

  const NOOR_WARDROBE = {
    dresses: {
      label: "فساتين",
      items: [
        { id: "noor_dress_pink", label: "فستان الأميرة الوردي", swatch: "#F5B2C3", icon: "👗" },
        { id: "noor_dress_ivory", label: "فستان الحرير العاجي", swatch: "#FAF2E4", icon: "✨" },
        { id: "noor_dress_burgundy", label: "فستان السهرة العنابي", swatch: "#8F3248", icon: "🌹" },
        { id: "noor_dress_lavender", label: "فستان اللافندر الحالم", swatch: "#D7C4F2", icon: "💜" }
      ]
    },
    skirts: {
      label: "تنانير",
      items: [
        { id: "noor_skirt_pink", label: "تنورة بليسيه وردية", swatch: "#EFA2B5", icon: "👚" },
        { id: "noor_skirt_cream", label: "تنورة كريمية وبلوزة خضراء", swatch: "#9BB39E", icon: "🌿" }
      ]
    },
    casual: {
      label: "ملابس كاجوال",
      items: [
        { id: "noor_casual_beige", label: "طقم كارديجان عاجي", swatch: "#E8D8C0", icon: "🧥" },
        { id: "noor_casual_denim", label: "جاكيت جينز ناعم وفستان", swatch: "#9BB7D4", icon: "💙" }
      ]
    },
    shoes: {
      label: "أحذية",
      items: [
        { id: "noor_shoes_pink_heels", label: "كعب لؤلؤي وردي", swatch: "#E8899E", icon: "👠" },
        { id: "noor_shoes_gold_heels", label: "كعب ذهبي ملكي", swatch: "#DFBE74", icon: "✨" },
        { id: "noor_shoes_cream_flats", label: "حذاء باليرينا كريمي", swatch: "#F8EFE2", icon: "🩰" },
        { id: "noor_shoes_white_sneakers", label: "سنيكرز أبيض أنيق", swatch: "#FFFFFF", icon: "👟" }
      ]
    },
    bags: {
      label: "حقائب",
      items: [
        { id: "noor_bag_pearl", label: "حقيبة لؤلؤية صغيرة", swatch: "#FFFDF9", icon: "👜" },
        { id: "noor_bag_pink_chain", label: "حقيبة وردية بسلسلة", swatch: "#F29CB0", icon: "👛" },
        { id: "noor_bag_cream_tote", label: "حقيبة كريمية كلاسيكية", swatch: "#EFE0CA", icon: "🛍️" },
        { id: "none", label: "بدون حقيبة", swatch: "#EAE4DC", icon: "✕" }
      ]
    },
    accessories: {
      label: "إكسسوارات",
      items: [
        { id: "noor_acc_tiara", label: "تاج الأميرة الذهبي", swatch: "#F3D47C", icon: "👑" },
        { id: "noor_acc_necklace", label: "عقد اللؤلؤ والقلب", swatch: "#FFFDF9", icon: "📿" },
        { id: "noor_acc_hairpins", label: "مشابك وردية للشعر", swatch: "#F7B2C4", icon: "🌸" },
        { id: "noor_acc_sunglasses", label: "نظارة شمسية أنيقة", swatch: "#4A2E35", icon: "🕶️" },
        { id: "none", label: "بدون إكسسوار", swatch: "#EAE4DC", icon: "✕" }
      ]
    },
    hair: {
      label: "تسريحات شعر",
      items: [
        { id: "long", label: "شعر طويل منسدل", swatch: "#23191C", icon: "👩🏻" },
        { id: "halfup", label: "نصف رفعة بفيونكة", swatch: "#E88DA1", icon: "🎀" },
        { id: "braid", label: "ضفيرة جانبية رومانسية", swatch: "#2C2024", icon: "✨" },
        { id: "wavy", label: "تسريحة أميرة مموجة", swatch: "#1D1417", icon: "💫" }
      ]
    }
  };

  const NAJI_WARDROBE = {
    shirts: {
      label: "قمصان",
      items: [
        { id: "naji_top_shirt_white", label: "قميص أبيض كلاسيكي", swatch: "#FFFFFF", icon: "👔" },
        { id: "naji_top_shirt_beige", label: "قميص بيج رملي أنيق", swatch: "#EFE0CC", icon: " shirts" },
        { id: "naji_top_shirt_sky", label: "قميص أزرق سماوي", swatch: "#CFE1F2", icon: "🩵" }
      ]
    },
    tshirts: {
      label: "تيشيرتات",
      items: [
        { id: "naji_top_tee_white", label: "تيشيرت أبيض قطني", swatch: "#FAF8F5", icon: "👕" },
        { id: "naji_top_tee_black", label: "تيشيرت أسود أنيق", swatch: "#25262B", icon: "🖤" },
        { id: "naji_top_tee_olive", label: "تيشيرت زيتوني هادئ", swatch: "#6E846C", icon: "🌿" }
      ]
    },
    pants: {
      label: "بناطيل",
      items: [
        { id: "naji_pants_black", label: "بنطال رسمي أسود", swatch: "#23252C", icon: "👖" },
        { id: "naji_pants_beige", label: "بنطال تشينو بيج", swatch: "#D7C1A3", icon: "🤎" },
        { id: "naji_pants_navy", label: "بنطال كحلي أنيق", swatch: "#24354D", icon: "💙" }
      ]
    },
    jackets: {
      label: "جاكيتات",
      items: [
        { id: "naji_jacket_navy", label: "بليزر كحلي ملكي", swatch: "#26354B", icon: "🤵" },
        { id: "naji_jacket_beige", label: "جاكيت بيج كاجوال", swatch: "#E8D8C0", icon: "🧥" },
        { id: "naji_jacket_brown", label: "بليزر بني دافئ", swatch: "#5E4232", icon: "🤎" },
        { id: "none", label: "بدون جاكيت", swatch: "#EAE4DC", icon: "✕" }
      ]
    },
    shoes: {
      label: "أحذية",
      items: [
        { id: "naji_shoes_brown", label: "حذاء رسمي بني دافئ", swatch: "#6B4631", icon: "👞" },
        { id: "naji_shoes_black", label: "حذاء لوفر أسود", swatch: "#1F2024", icon: "🖤" },
        { id: "naji_shoes_sneakers", label: "سنيكرز أبيض عصري", swatch: "#FFFFFF", icon: "👟" }
      ]
    },
    accessories: {
      label: "ساعات وإكسسوارات",
      items: [
        { id: "naji_acc_watch_gold", label: "ساعة ذهبية كلاسيكية", swatch: "#D4AF5A", icon: "⌚" },
        { id: "naji_acc_watch_leather", label: "ساعة جلد بني فاخرة", swatch: "#5A3928", icon: "🕰️" },
        { id: "naji_acc_sunglasses", label: "نظارة شمسية سوداء", swatch: "#191A1E", icon: "🕶️" },
        { id: "none", label: "بدون إكسسوار", swatch: "#EAE4DC", icon: "✕" }
      ]
    }
  };
  // Fix minor icon typo in Naji shirts
  NAJI_WARDROBE.shirts.items[1].icon = "👔";

  const WAFFLES = [
    { id: "waffle_strawberry", name: "وافل بالفراولة", img: "assets/food/waffle_strawberry.svg" },
    { id: "waffle_chocolate", name: "وافل بالشوكولاتة", img: "assets/food/waffle_chocolate.svg" },
    { id: "waffle_icecream", name: "وافل بالآيس كريم", img: "assets/food/waffle_icecream.svg" }
  ];

  const CUTE_ITEMS = [
    { id: "cute_mug", name: "أكواب لطيفة (كوب الأرنوب)", img: "assets/products/cute_mug.svg" },
    { id: "cute_accessories", name: "إكسسوارات ومشابك", img: "assets/products/cute_accessories.svg" },
    { id: "cute_plushie", name: "دمى قطنية ناعمة", img: "assets/products/cute_plushie.svg" },
    { id: "cute_mirror", name: "مرايا أميرات ذهبية", img: "assets/products/cute_mirror.svg" },
    { id: "cute_bracelet", name: "أساور وردية وذهبية", img: "assets/products/cute_bracelet.svg" },
    { id: "cute_notebook", name: "دفتر مذكرات لطيف", img: "assets/products/cute_notebook.svg" },
    { id: "cute_candle", name: "شمعة معطرة بالورد", img: "assets/products/cute_candle.svg" }
  ];

  const GEANT_PRODUCTS = [
    { id: "galaxy_jewels", name: "جواهر تبع جالكسي", category: "chocolate", img: "assets/products/geant_galaxy_jewels.svg" },
    { id: "mms_yellow", name: "أمنميز الأصفر", category: "chocolate", img: "assets/products/geant_mms_yellow.svg" },
    { id: "today_colorful", name: "توداي الملون", category: "biscuits", img: "assets/products/geant_today_colorful.svg" },
    { id: "oreo_moment", name: "مومنت أوريو", category: "biscuits", img: "assets/products/geant_oreo_moment.svg" },
    { id: "galaxy_caramel", name: "جالكسي كراميل", category: "chocolate", img: "assets/products/geant_galaxy_caramel.svg" },
    { id: "kinder_bueno", name: "كندر بوينو", category: "chocolate", img: "assets/products/geant_kinder_bueno.svg" },
    { id: "ferrero_rocher", name: "فيريرو روشيه", category: "chocolate", img: "assets/products/geant_ferrero.svg" },
    { id: "lotus_biscuit", name: "بسكويت لوتس", category: "biscuits", img: "assets/products/geant_lotus_biscuit.svg" },
    { id: "wafer_hazelnut", name: "ويفر شوكولاتة بندق", category: "biscuits", img: "assets/products/geant_wafer_hazelnut.svg" },
    { id: "lays_vinegar", name: "شيبس ليز بالملح والخل", category: "chips", img: "assets/products/geant_lays_vinegar.svg" },
    { id: "doritos_nacho", name: "دوريتوس جبنة ناتشو", category: "chips", img: "assets/products/geant_doritos_nacho.svg" },
    { id: "pringles_orig", name: "برينجلز أوريجينال", category: "chips", img: "assets/products/geant_pringles.svg" },
    { id: "cheetos_crunchy", name: "شيتوس كرانشي", category: "chips", img: "assets/products/geant_cheetos.svg" }
  ];

  const MOVIES = [
    { id: "asal_eswed", title: "عسل أسود", isEgyptian: true, badge: "فيلم مصري 🎬" },
    { id: "saidi_univ", title: "صعيدي في الجامعة الأمريكية", isEgyptian: true, badge: "فيلم مصري 🎬" },
    { id: "morgan_ahmed", title: "مرجان أحمد مرجان", isEgyptian: true, badge: "فيلم مصري 🎬" },
    { id: "lilo_stitch", title: "Stitch / Lilo & Stitch", isEgyptian: false, badge: "أنيميشن لطيف 💙" },
    { id: "cat_in_hat", title: "The Cat in the Hat", isEgyptian: false, badge: "كوميدي عائلي 🎩" }
  ];

  const MAIN_DISHES = [
    { id: "dish_steak", name: "ستيك", img: "assets/food/dish_steak.svg" },
    { id: "dish_pasta", name: "باستا", img: "assets/food/dish_pasta.svg" },
    { id: "dish_chicken", name: "دجاج بالصوص", img: "assets/food/dish_chicken.svg" },
    { id: "dish_shrimp", name: "روبيان", img: "assets/food/dish_shrimp.svg" },
    { id: "dish_sushi", name: "سوشي", img: "assets/food/dish_sushi.svg" },
    { id: "dish_salad", name: "سلطة", img: "assets/food/dish_salad.svg" },
    { id: "dish_lasagna", name: "لازانيا", img: "assets/food/dish_lasagna.svg" },
    { id: "dish_risotto", name: "ريزوتو بالفطر", img: "assets/food/dish_risotto.svg" }
  ];

  const DESSERTS = [
    { id: "dessert_cheesecake", name: "تشيز كيك", img: "assets/food/dessert_cheesecake.svg" },
    { id: "dessert_molten", name: "مولتن كيك", img: "assets/food/dessert_molten.svg" },
    { id: "dessert_caramel", name: "كريم كراميل", img: "assets/food/dessert_caramel.svg" },
    { id: "dessert_strawberry", name: "حلى بالفراولة", img: "assets/food/dessert_strawberry.svg" }
  ];

  const FLOWERS = [
    { id: "rose_red", name: "وردة حمراء", img: "assets/flowers/rose_red.svg" },
    { id: "rose_pink", name: "وردة وردية", img: "assets/flowers/rose_pink.svg" },
    { id: "rose_white", name: "وردة بيضاء", img: "assets/flowers/rose_white.svg" },
    { id: "tulip", name: "توليب", img: "assets/flowers/tulip.svg" },
    { id: "baby_rose", name: "بيبي روز", img: "assets/flowers/baby_rose.svg" },
    { id: "lavender", name: "لافندر", img: "assets/flowers/lavender.svg" },
    { id: "sunflower", name: "دوار الشمس", img: "assets/flowers/sunflower.svg" },
    { id: "mixed_bouquet", name: "باقة مختلطة", img: "assets/flowers/mixed_bouquet.svg" }
  ];

  const SCENE_META = {
    "scene-opening": { label: "البداية 🌹" },
    "scene-contract": { label: "عقد العمر 📜" },
    "scene-dressup": { label: "اختيار الإطلالة 👗" },
    "scene-stop-1": { label: "١. صهاريج عدن 🏛️" },
    "scene-stop-2": { label: "٢. Snow Cream 🧇" },
    "scene-stop-3": { label: "٣. المتجر اللطيف 🧸" },
    "scene-stop-4": { label: "٤. جيان عدن مول 🛒" },
    "scene-stop-5": { label: "٥. السينما 🎬" },
    "scene-stop-6": { label: "٦. مطعم السمك 🐟" },
    "scene-stop-7": { label: "٧. المطعم الفخم 🕯️" },
    "scene-stop-8": { label: "٨. محل الورود 💐" },
    "scene-farewell": { label: "الوداع والسلفي 📸" },
    "scene-magazine": { label: "مجلة يوم مع ملكتي ❤️" }
  };

  // ==========================================================================
  // STATE MANAGEMENT (with localStorage persistence)
  // ==========================================================================

  function getDefaultState() {
    return {
      currentScene: "scene-opening",
      signed: false,
      signedDate: "",
      outfitsConfirmed: false,
      noorOutfit: {
        hair: "long",
        garment: "noor_dress_pink",
        shoes: "noor_shoes_pink_heels",
        bag: "noor_bag_pearl",
        accessory: "noor_acc_tiara"
      },
      najiOutfit: {
        top: "naji_top_shirt_white",
        pants: "naji_pants_black",
        jacket: "naji_jacket_navy",
        shoes: "naji_shoes_brown",
        accessory: "naji_acc_watch_gold"
      },
      waffles: [],
      cuteItems: [],
      geantCart: {}, // { productId: count }
      movieId: null,
      mainDishes: [],
      desserts: [],
      bouquet: {}, // { flowerId: count }
      selfieTaken: false,
      magPage: 0
    };
  }

  let state = loadState();
  let activeDressupChar = "noor";
  let activeDressupCat = "dresses";
  let activeGeantCat = "all";

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      const def = getDefaultState();
      return {
        ...def,
        ...parsed,
        noorOutfit: { ...def.noorOutfit, ...(parsed.noorOutfit || {}) },
        najiOutfit: { ...def.najiOutfit, ...(parsed.najiOutfit || {}) },
        geantCart: parsed.geantCart || {},
        bouquet: parsed.bouquet || {}
      };
    } catch (e) {
      return getDefaultState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota issues in restricted private modes
    }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast-banner");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  // ==========================================================================
  // LAYERED 2D CHARACTER RENDERER
  // ==========================================================================

  function renderNoorHTML() {
    const o = state.noorOutfit;
    const layers = [
      { src: `assets/characters/noor_hair_back_${o.hair}.svg`, cls: "hair-back-layer" },
      { src: `assets/characters/noor_3d_base.png`, cls: "char-3d-base" },
      { src: `assets/outfits/${o.shoes}.svg`, cls: "outfit-layer" },
      { src: `assets/outfits/${o.garment}.svg`, cls: "outfit-layer" },
      { src: `assets/characters/noor_hair_front_${o.hair}.svg`, cls: "hair-front-layer" }
    ];
    if (o.bag && o.bag !== "none") {
      layers.push({ src: `assets/outfits/${o.bag}.svg`, cls: "acc-layer" });
    }
    if (o.accessory && o.accessory !== "none") {
      layers.push({ src: `assets/outfits/${o.accessory}.svg`, cls: "acc-layer" });
    }

    return layers
      .map(item => `<img src="${item.src}" class="char-layer ${item.cls}" alt="" />`)
      .join("");
  }

  function renderNajiHTML() {
    const o = state.najiOutfit;
    const layers = [
      { src: `assets/characters/naji_3d_base.png`, cls: "char-3d-base" },
      { src: `assets/outfits/${o.pants}.svg`, cls: "outfit-layer" },
      { src: `assets/outfits/${o.top}.svg`, cls: "outfit-layer" }
    ];
    if (o.jacket && o.jacket !== "none") {
      layers.push({ src: `assets/outfits/${o.jacket}.svg`, cls: "outfit-layer" });
    }
    layers.push({ src: `assets/outfits/${o.shoes}.svg`, cls: "outfit-layer" });
    if (o.accessory && o.accessory !== "none") {
      layers.push({ src: `assets/outfits/${o.accessory}.svg`, cls: "acc-layer" });
    }

    return layers
      .map(item => `<img src="${item.src}" class="char-layer ${item.cls}" alt="" />`)
      .join("");
  }

  function syncAllCharacterAvatars() {
    const noorHTML = renderNoorHTML();
    const najiHTML = renderNajiHTML();

    const noorTargets = [
      "dressup-noor-avatar",
      "stop1-noor", "stop2-noor", "stop3-noor", "stop4-noor",
      "stop5-noor", "stop6-noor", "stop7-noor", "stop8-noor"
    ];
    const najiTargets = [
      "dressup-naji-avatar",
      "stop1-naji", "stop2-naji", "stop3-naji", "stop4-naji",
      "stop5-naji", "stop6-naji", "stop7-naji", "stop8-naji"
    ];

    noorTargets.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = noorHTML;
    });
    najiTargets.forEach(id => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = najiHTML;
    });
  }

  // ==========================================================================
  // SCENE NAVIGATION
  // ==========================================================================

  function goToScene(sceneId) {
    state.currentScene = sceneId;
    saveState();

    document.querySelectorAll(".scene").forEach(sec => {
      sec.classList.add("hidden");
      sec.classList.remove("active");
    });

    const target = document.getElementById(sceneId);
    if (target) {
      target.classList.remove("hidden");
      target.classList.add("active");
    }

    const header = document.getElementById("app-header");
    const stepLabel = document.getElementById("scene-progress-label");
    const jumpMagBtn = document.getElementById("btn-jump-mag");

    if (sceneId === "scene-opening") {
      header.classList.add("hidden");
    } else {
      header.classList.remove("hidden");
      if (stepLabel && SCENE_META[sceneId]) {
        stepLabel.textContent = SCENE_META[sceneId].label;
      }
      if (jumpMagBtn) {
        if (state.signed && sceneId !== "scene-magazine") {
          jumpMagBtn.classList.remove("hidden");
        } else {
          jumpMagBtn.classList.add("hidden");
        }
      }
    }

    syncAllCharacterAvatars();

    if (sceneId === "scene-magazine") {
      renderDigitalMagazine();
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // ==========================================================================
  // SCENE 0: OPENING INTERACTIONS (Yes / Dodging No / Bring Paper)
  // ==========================================================================

  function initOpeningScene() {
    const btnYes = document.getElementById("btn-open-yes");
    const btnNo = document.getElementById("btn-open-no");
    const btnPaper = document.getElementById("btn-open-paper");
    const replyBubble = document.getElementById("opening-reply-bubble");
    const stage = document.getElementById("opening-stage");

    const noMessages = [
      "بتخرجي مع بالغغصببب",
      "طيب اندكني بجيب لك ورقه وافقي!!",
      "لوسمحتي عشان خاطري 😔",
      "أنا ع روحك عيب 😔",
      "يالوماه!!"
    ];
    let noClicks = 0;

    btnYes.addEventListener("click", () => {
      replyBubble.textContent = "«يا مجنونه لا لازم ورقه»";
      replyBubble.classList.remove("hidden");
      btnPaper.style.transform = "scale(1.07)";
      setTimeout(() => { btnPaper.style.transform = ""; }, 350);
    });

    function dodgeNoButton(e) {
      if (e) e.preventDefault();
      if (noClicks < noMessages.length) {
        btnNo.textContent = noMessages[noClicks];
      } else {
        btnNo.textContent = noMessages[noMessages.length - 1];
        showToast("اضغطي «تجيب الورقه» يا ملكتي 🌹");
      }
      noClicks += 1;

      // Compute safe bounded translation so button NEVER exits the visible screen
      const stageRect = stage.getBoundingClientRect();
      const btnRect = btnNo.getBoundingClientRect();
      const safePad = 14;

      const maxLeftMove = Math.max(0, btnRect.left - Math.max(safePad, stageRect.left + safePad));
      const maxRightMove = Math.max(0, Math.min(window.innerWidth - safePad, stageRect.right - safePad) - btnRect.right);
      const maxUpMove = Math.max(0, btnRect.top - Math.max(safePad, stageRect.top + safePad));
      const maxDownMove = Math.max(0, Math.min(window.innerHeight - safePad, stageRect.bottom - safePad) - btnRect.bottom);

      // Parse existing transform if any
      const currentX = parseFloat(btnNo.dataset.tx || "0");
      const currentY = parseFloat(btnNo.dataset.ty || "0");

      const minDx = -maxLeftMove;
      const maxDx = maxRightMove;
      const minDy = -maxUpMove;
      const maxDy = maxDownMove;

      let stepX = (Math.random() > 0.5 ? 1 : -1) * (36 + Math.random() * 44);
      let stepY = (Math.random() > 0.5 ? 1 : -1) * (24 + Math.random() * 34);

      if (stepX < minDx) stepX = Math.min(maxDx, Math.abs(stepX));
      if (stepX > maxDx) stepX = Math.max(minDx, -Math.abs(stepX));
      if (stepY < minDy) stepY = Math.min(maxDy, Math.abs(stepY));
      if (stepY > maxDy) stepY = Math.max(minDy, -Math.abs(stepY));

      const nextX = Math.max(-110, Math.min(110, currentX + stepX));
      const nextY = Math.max(-75, Math.min(75, currentY + stepY));

      // Final viewport clamp check
      const projectedLeft = btnRect.left + (nextX - currentX);
      const projectedRight = btnRect.right + (nextX - currentX);
      const projectedTop = btnRect.top + (nextY - currentY);
      const projectedBottom = btnRect.bottom + (nextY - currentY);

      const safeX = (projectedLeft < safePad || projectedRight > window.innerWidth - safePad) ? 0 : nextX;
      const safeY = (projectedTop < safePad || projectedBottom > window.innerHeight - safePad) ? 0 : nextY;

      btnNo.dataset.tx = String(safeX);
      btnNo.dataset.ty = String(safeY);
      btnNo.style.transform = `translate(${safeX}px, ${safeY}px)`;
    }

    btnNo.addEventListener("click", dodgeNoButton);

    btnPaper.addEventListener("click", () => {
      goToScene("scene-contract");
    });
  }

  // ==========================================================================
  // SCENE 1: CONTRACT SIGNING
  // ==========================================================================

  function initContractScene() {
    const pad = document.getElementById("signature-pad");
    const placeholder = document.getElementById("signature-placeholder");
    const sigSvg = document.getElementById("signature-svg");
    const seal = document.getElementById("contract-seal");
    const zaghroutaBox = document.getElementById("zaghrouta-box");
    const btnToDressup = document.getElementById("btn-to-dressup");

    function applySignedUI(animate) {
      pad.classList.add("signed");
      placeholder.classList.add("hidden");
      sigSvg.classList.remove("hidden");
      if (animate) sigSvg.classList.add("animate");
      seal.classList.remove("hidden");
      zaghroutaBox.classList.remove("hidden");
    }

    if (state.signed) {
      applySignedUI(false);
    }

    pad.addEventListener("click", () => {
      if (state.signed) return;
      state.signed = true;
      state.signedDate = new Date().toLocaleDateString("ar-YE", {
        year: "numeric",
        month: "long",
        day: "numeric"
      });
      saveState();
      applySignedUI(true);
      showToast("تم توقيع عقد العمر بنجاح ❤️");
    });

    btnToDressup.addEventListener("click", () => {
      goToScene("scene-dressup");
    });
  }

  // ==========================================================================
  // SCENE 2: 2D DRESS-UP GAME
  // ==========================================================================

  function initDressupScene() {
    const charTabs = document.querySelectorAll(".char-tab");
    const catContainer = document.getElementById("wardrobe-categories");
    const itemsGrid = document.getElementById("wardrobe-items-grid");
    const btnConfirm = document.getElementById("btn-confirm-outfits");
    const confirmResult = document.getElementById("dressup-confirm-result");
    const btnStartDate = document.getElementById("btn-start-date");

    if (state.outfitsConfirmed) {
      confirmResult.classList.remove("hidden");
    }

    function getCurrentSelectionForCategory(charKey, catKey) {
      if (charKey === "noor") {
        if (catKey === "dresses" || catKey === "skirts" || catKey === "casual") {
          return state.noorOutfit.garment;
        }
        if (catKey === "shoes") return state.noorOutfit.shoes;
        if (catKey === "bags") return state.noorOutfit.bag;
        if (catKey === "accessories") return state.noorOutfit.accessory;
        if (catKey === "hair") return state.noorOutfit.hair;
      } else {
        if (catKey === "shirts" || catKey === "tshirts") return state.najiOutfit.top;
        if (catKey === "pants") return state.najiOutfit.pants;
        if (catKey === "jackets") return state.najiOutfit.jacket;
        if (catKey === "shoes") return state.najiOutfit.shoes;
        if (catKey === "accessories") return state.najiOutfit.accessory;
      }
      return null;
    }

    function selectWardrobeItem(charKey, catKey, itemId) {
      if (charKey === "noor") {
        if (catKey === "dresses" || catKey === "skirts" || catKey === "casual") {
          state.noorOutfit.garment = itemId;
        } else if (catKey === "shoes") {
          state.noorOutfit.shoes = itemId;
        } else if (catKey === "bags") {
          state.noorOutfit.bag = itemId;
        } else if (catKey === "accessories") {
          state.noorOutfit.accessory = itemId;
        } else if (catKey === "hair") {
          state.noorOutfit.hair = itemId;
        }
      } else {
        if (catKey === "shirts" || catKey === "tshirts") {
          state.najiOutfit.top = itemId;
        } else if (catKey === "pants") {
          state.najiOutfit.pants = itemId;
        } else if (catKey === "jackets") {
          state.najiOutfit.jacket = itemId;
        } else if (catKey === "shoes") {
          state.najiOutfit.shoes = itemId;
        } else if (catKey === "accessories") {
          state.najiOutfit.accessory = itemId;
        }
      }
      saveState();
      syncAllCharacterAvatars();
      renderWardrobeItems();
    }

    function renderCategories() {
      const catalog = activeDressupChar === "noor" ? NOOR_WARDROBE : NAJI_WARDROBE;
      const catKeys = Object.keys(catalog);
      if (!catKeys.includes(activeDressupCat)) {
        activeDressupCat = catKeys[0];
      }

      catContainer.innerHTML = catKeys
        .map(key => `
          <button type="button" class="cat-pill ${key === activeDressupCat ? "active" : ""}" data-cat="${key}">
            ${catalog[key].label}
          </button>
        `)
        .join("");

      catContainer.querySelectorAll(".cat-pill").forEach(btn => {
        btn.addEventListener("click", () => {
          activeDressupCat = btn.dataset.cat;
          renderCategories();
          renderWardrobeItems();
        });
      });
    }

    function renderWardrobeItems() {
      const catalog = activeDressupChar === "noor" ? NOOR_WARDROBE : NAJI_WARDROBE;
      const items = catalog[activeDressupCat].items;
      const selectedId = getCurrentSelectionForCategory(activeDressupChar, activeDressupCat);

      itemsGrid.innerHTML = items
        .map(item => `
          <button type="button" class="wardrobe-item-btn ${item.id === selectedId ? "selected" : ""}" data-item-id="${item.id}">
            <span class="wardrobe-swatch" style="background:${item.swatch}">${item.icon}</span>
            <span class="wardrobe-item-label">${item.label}</span>
          </button>
        `)
        .join("");

      itemsGrid.querySelectorAll(".wardrobe-item-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          selectWardrobeItem(activeDressupChar, activeDressupCat, btn.dataset.itemId);
        });
      });
    }

    charTabs.forEach(tab => {
      tab.addEventListener("click", () => {
        charTabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        activeDressupChar = tab.dataset.targetChar;
        activeDressupCat = activeDressupChar === "noor" ? "dresses" : "shirts";
        renderCategories();
        renderWardrobeItems();
      });
    });

    btnConfirm.addEventListener("click", () => {
      state.outfitsConfirmed = true;
      saveState();
      confirmResult.classList.remove("hidden");
      confirmResult.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    btnStartDate.addEventListener("click", () => {
      goToScene("scene-stop-1");
    });

    renderCategories();
    renderWardrobeItems();
  }

  // ==========================================================================
  // STOP 2: SNOW CREAM WAFFLES
  // ==========================================================================

  function initStop2Waffles() {
    const grid = document.getElementById("waffle-options-grid");
    const tableDisplay = document.getElementById("waffle-table-display");
    const btnNext = document.getElementById("btn-stop2-next");

    function renderWaffles() {
      grid.innerHTML = WAFFLES.map(w => {
        const isSelected = state.waffles.includes(w.id);
        return `
          <button type="button" class="choice-card ${isSelected ? "selected" : ""}" data-waffle-id="${w.id}">
            <img src="${w.img}" alt="${w.name}" />
            <span class="choice-card-title">${w.name}</span>
            <span class="choice-check-badge">${isSelected ? "✓ مختار" : "+ اختاري"}</span>
          </button>
        `;
      }).join("");

      tableDisplay.innerHTML = state.waffles
        .map(id => {
          const item = WAFFLES.find(w => w.id === id);
          return item ? `<img src="${item.img}" class="plated-item-img" alt="${item.name}" title="${item.name}" />` : "";
        })
        .join("");

      grid.querySelectorAll(".choice-card").forEach(card => {
        card.addEventListener("click", () => {
          const id = card.dataset.waffleId;
          if (state.waffles.includes(id)) {
            state.waffles = state.waffles.filter(x => x !== id);
          } else {
            state.waffles.push(id);
          }
          saveState();
          renderWaffles();
        });
      });
    }

    btnNext.addEventListener("click", () => {
      if (state.waffles.length === 0) {
        showToast("اختاري نوع وافل واحد على الأقل يا كوين 🧇");
        return;
      }
      goToScene("scene-stop-3");
    });

    renderWaffles();
  }

  // ==========================================================================
  // STOP 3: CUTE THINGS STORE
  // ==========================================================================

  function initStop3CuteStore() {
    const grid = document.getElementById("cute-items-grid");
    const bagPreview = document.getElementById("bag-items-preview");
    const bagCountLabel = document.getElementById("bag-count-label");
    const bagList = document.getElementById("bag-items-list");

    function renderCuteStore() {
      grid.innerHTML = CUTE_ITEMS.map(item => {
        const isSelected = state.cuteItems.includes(item.id);
        return `
          <button type="button" class="choice-card ${isSelected ? "selected" : ""}" data-cute-id="${item.id}">
            <img src="${item.img}" alt="${item.name}" />
            <span class="choice-card-title">${item.name}</span>
            <span class="choice-check-badge">${isSelected ? "✓ في الحقيبة" : "+ أضيفي للحقيبة"}</span>
          </button>
        `;
      }).join("");

      const selectedObjects = state.cuteItems
        .map(id => CUTE_ITEMS.find(i => i.id === id))
        .filter(Boolean);

      bagPreview.innerHTML = selectedObjects
        .map(item => `<img src="${item.img}" class="bag-mini-thumb" alt="${item.name}" title="${item.name}" />`)
        .join("");

      if (selectedObjects.length === 0) {
        bagCountLabel.textContent = "الحقيبة فارغة حاليًا";
        bagList.innerHTML = "";
      } else {
        bagCountLabel.textContent = `في حقيبتك ${selectedObjects.length} أغراض لطيفة ✨`;
        bagList.innerHTML = selectedObjects.map(item => `<li>${item.name}</li>`).join("");
      }

      grid.querySelectorAll(".choice-card").forEach(card => {
        card.addEventListener("click", () => {
          const id = card.dataset.cuteId;
          if (state.cuteItems.includes(id)) {
            state.cuteItems = state.cuteItems.filter(x => x !== id);
          } else {
            state.cuteItems.push(id);
          }
          saveState();
          renderCuteStore();
        });
      });
    }

    renderCuteStore();
  }

  // ==========================================================================
  // STOP 4: GÉANT SUPERMARKET IN ADEN MALL
  // ==========================================================================

  function initStop4Geant() {
    const catTabs = document.getElementById("geant-category-tabs");
    const grid = document.getElementById("geant-products-grid");
    const cartList = document.getElementById("geant-cart-list");
    const totalBadge = document.getElementById("geant-total-badge");

    function renderGeant() {
      const filtered = activeGeantCat === "all"
        ? GEANT_PRODUCTS
        : GEANT_PRODUCTS.filter(p => p.category === activeGeantCat);

      grid.innerHTML = filtered.map(prod => {
        const qty = state.geantCart[prod.id] || 0;
        return `
          <div class="qty-product-card ${qty > 0 ? "has-qty" : ""}">
            <img src="${prod.img}" alt="${prod.name}" />
            <div class="qty-product-name">${prod.name}</div>
            <div class="qty-controls">
              <button type="button" class="qty-btn plus" data-action="inc" data-id="${prod.id}" aria-label="زيادة">+</button>
              <span class="qty-value">${qty}</span>
              <button type="button" class="qty-btn minus" data-action="dec" data-id="${prod.id}" aria-label="تقليل">-</button>
            </div>
          </div>
        `;
      }).join("");

      grid.querySelectorAll(".qty-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          const current = state.geantCart[id] || 0;
          if (btn.dataset.action === "inc") {
            state.geantCart[id] = current + 1;
          } else if (current > 0) {
            if (current === 1) {
              delete state.geantCart[id];
            } else {
              state.geantCart[id] = current - 1;
            }
          }
          saveState();
          renderGeant();
        });
      });

      // Update Cart Panel
      const entries = Object.entries(state.geantCart).filter(([, count]) => count > 0);
      const totalItems = entries.reduce((sum, [, count]) => sum + count, 0);
      totalBadge.textContent = `${totalItems} قطع`;

      if (entries.length === 0) {
        cartList.innerHTML = `<p class="empty-cart-msg">العربة بانتظار اختياراتك اللذيذة!</p>`;
      } else {
        cartList.innerHTML = entries.map(([id, count]) => {
          const prod = GEANT_PRODUCTS.find(p => p.id === id);
          const title = prod ? prod.name : id;
          return `
            <div class="cart-row">
              <span>${title}</span>
              <span class="cart-row-qty">× ${count}</span>
            </div>
          `;
        }).join("");
      }
    }

    catTabs.querySelectorAll(".cat-pill").forEach(pill => {
      pill.addEventListener("click", () => {
        catTabs.querySelectorAll(".cat-pill").forEach(p => p.classList.remove("active"));
        pill.classList.add("active");
        activeGeantCat = pill.dataset.geantCat;
        renderGeant();
      });
    });

    renderGeant();
  }

  // ==========================================================================
  // STOP 5: CINEMA
  // ==========================================================================

  function initStop5Cinema() {
    const grid = document.getElementById("movies-grid");
    const dialogueBox = document.getElementById("cinema-dialogue-sequence");
    const ticketWrap = document.getElementById("cinema-ticket-wrapper");
    const ticketMovie = document.getElementById("ticket-movie-name");
    const screenTitle = document.getElementById("cinema-screen-title");
    const btnNext = document.getElementById("btn-stop5-next");

    function renderCinema() {
      grid.innerHTML = MOVIES.map(m => {
        const selected = state.movieId === m.id;
        return `
          <button type="button" class="choice-card ${selected ? "selected" : ""}" data-movie-id="${m.id}">
            <span class="choice-check-badge">${m.badge}</span>
            <span class="choice-card-title">${m.title}</span>
          </button>
        `;
      }).join("");

      const chosen = MOVIES.find(m => m.id === state.movieId);
      if (chosen) {
        screenTitle.textContent = `🎬 ${chosen.title}`;
        dialogueBox.classList.remove("hidden");
        ticketWrap.classList.remove("hidden");
        btnNext.classList.remove("hidden");
        ticketMovie.textContent = chosen.title;

        if (chosen.isEgyptian) {
          dialogueBox.innerHTML = `
            <div class="dialogue-bubble warm-gold"><span class="speaker-tag">ناجي:</span> «ياخي أكره مصر حرام عليك»</div>
            <div class="dialogue-bubble soft-pink"><span class="speaker-tag">نور:</span> «يالولي عشاني 😔»</div>
            <div class="dialogue-bubble warm-gold"><span class="speaker-tag">ناجي:</span> «يحرق أبو مصر واليمن تدللي ياقمر»</div>
          `;
        } else {
          dialogueBox.innerHTML = `
            <div class="dialogue-bubble warm-gold"><span class="speaker-tag">ناجي:</span> «الحمدلله ، خفت تختاري المصري وتذوبني عيونك وأوافق»</div>
          `;
        }
      }

      grid.querySelectorAll(".choice-card").forEach(card => {
        card.addEventListener("click", () => {
          state.movieId = card.dataset.movieId;
          saveState();
          renderCinema();
        });
      });
    }

    renderCinema();
  }

  // ==========================================================================
  // STOP 7: LUXURY RESTAURANT
  // ==========================================================================

  function initStop7LuxuryRestaurant() {
    const mainsGrid = document.getElementById("main-dishes-grid");
    const dessertsGrid = document.getElementById("desserts-grid");
    const tableDisplay = document.getElementById("restaurant-table-display");
    const complimentBox = document.getElementById("dessert-compliment-box");

    function renderRestaurant() {
      mainsGrid.innerHTML = MAIN_DISHES.map(d => {
        const selected = state.mainDishes.includes(d.id);
        return `
          <button type="button" class="choice-card ${selected ? "selected" : ""}" data-main-id="${d.id}">
            <img src="${d.img}" alt="${d.name}" />
            <span class="choice-card-title">${d.name}</span>
            <span class="choice-check-badge">${selected ? "✓ على الطاولة" : "+ اطلبي"}</span>
          </button>
        `;
      }).join("");

      dessertsGrid.innerHTML = DESSERTS.map(d => {
        const selected = state.desserts.includes(d.id);
        return `
          <button type="button" class="choice-card ${selected ? "selected" : ""}" data-dessert-id="${d.id}">
            <img src="${d.img}" alt="${d.name}" />
            <span class="choice-card-title">${d.name}</span>
            <span class="choice-check-badge">${selected ? "✓ على الطاولة" : "+ اطلبي"}</span>
          </button>
        `;
      }).join("");

      // Render all selected mains + desserts visually onto the candlelit table
      const platedMains = state.mainDishes
        .map(id => MAIN_DISHES.find(x => x.id === id))
        .filter(Boolean);
      const platedDesserts = state.desserts
        .map(id => DESSERTS.find(x => x.id === id))
        .filter(Boolean);

      tableDisplay.innerHTML = [...platedMains, ...platedDesserts]
        .map(item => `<img src="${item.img}" class="plated-item-img" alt="${item.name}" title="${item.name}" />`)
        .join("");

      if (platedDesserts.length > 0) {
        complimentBox.classList.remove("hidden");
      } else {
        complimentBox.classList.add("hidden");
      }

      mainsGrid.querySelectorAll(".choice-card").forEach(card => {
        card.addEventListener("click", () => {
          const id = card.dataset.mainId;
          if (state.mainDishes.includes(id)) {
            state.mainDishes = state.mainDishes.filter(x => x !== id);
          } else {
            state.mainDishes.push(id);
          }
          saveState();
          renderRestaurant();
        });
      });

      dessertsGrid.querySelectorAll(".choice-card").forEach(card => {
        card.addEventListener("click", () => {
          const id = card.dataset.dessertId;
          if (state.desserts.includes(id)) {
            state.desserts = state.desserts.filter(x => x !== id);
          } else {
            state.desserts.push(id);
          }
          saveState();
          renderRestaurant();
        });
      });
    }

    renderRestaurant();
  }

  // ==========================================================================
  // STOP 8: FLOWER SHOP & LIVE INTERACTIVE BOUQUET BUILDER
  // ==========================================================================

  function buildVisualBouquetHTML(bouquetMap) {
    // Flatten selected flowers into individual stems (cap visual stems at 28 so bouquet stays lush & tidy while displaying exact counts in summary)
    const stems = [];
    Object.entries(bouquetMap).forEach(([flowerId, count]) => {
      const fObj = FLOWERS.find(f => f.id === flowerId);
      if (!fObj || count <= 0) return;
      const visualCopies = Math.min(count, 8);
      for (let i = 0; i < visualCopies; i++) {
        stems.push(fObj);
      }
    });

    if (stems.length === 0) return "";

    const total = stems.length;
    const maxSpread = Math.min(46, 12 + total * 3.5);

    return stems.map((flower, idx) => {
      const ratio = total === 1 ? 0 : (idx / (total - 1)) * 2 - 1; // -1 to +1
      const angle = ratio * maxSpread;
      const offsetX = ratio * 38;
      const offsetY = Math.abs(ratio) * 14;
      return `<img src="${flower.img}" class="bouquet-flower-stem" alt="${flower.name}" style="transform: translateX(calc(-50% + ${offsetX}px)) translateY(${offsetY}px) rotate(${angle}deg);" />`;
    }).join("");
  }

  function initStop8FlowerShop() {
    const grid = document.getElementById("flowers-grid");
    const stemsLayer = document.getElementById("bouquet-stems-layer");
    const summaryText = document.getElementById("bouquet-summary-text");
    const pillList = document.getElementById("bouquet-pill-list");

    function renderFlowerShop() {
      grid.innerHTML = FLOWERS.map(fl => {
        const qty = state.bouquet[fl.id] || 0;
        return `
          <div class="qty-product-card ${qty > 0 ? "has-qty" : ""}">
            <img src="${fl.img}" alt="${fl.name}" />
            <div class="qty-product-name">${fl.name}</div>
            <div class="qty-controls">
              <button type="button" class="qty-btn plus" data-action="inc" data-id="${fl.id}" aria-label="إضافة وردة">+</button>
              <span class="qty-value">${qty}</span>
              <button type="button" class="qty-btn minus" data-action="dec" data-id="${fl.id}" aria-label="تقليل وردة">-</button>
            </div>
          </div>
        `;
      }).join("");

      stemsLayer.innerHTML = buildVisualBouquetHTML(state.bouquet);

      const entries = Object.entries(state.bouquet).filter(([, c]) => c > 0);
      const totalFlowers = entries.reduce((sum, [, c]) => sum + c, 0);

      if (totalFlowers === 0) {
        summaryText.textContent = "اختاري الورود لتكوين باقتك";
        pillList.innerHTML = "";
      } else {
        summaryText.textContent = `باقة ملكية من ${totalFlowers} وردة 💐`;
        pillList.innerHTML = entries.map(([id, c]) => {
          const fl = FLOWERS.find(f => f.id === id);
          return `<li>${fl ? fl.name : id} × ${c}</li>`;
        }).join("");
      }

      grid.querySelectorAll(".qty-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.id;
          const current = state.bouquet[id] || 0;
          if (btn.dataset.action === "inc") {
            state.bouquet[id] = current + 1;
          } else if (current > 0) {
            if (current === 1) delete state.bouquet[id];
            else state.bouquet[id] = current - 1;
          }
          saveState();
          renderFlowerShop();
        });
      });
    }

    renderFlowerShop();
  }

  // ==========================================================================
  // SCENE 11: FAREWELL & SELFIE
  // ==========================================================================

  function initFarewellScene() {
    const btnSelfie = document.getElementById("btn-take-selfie");
    const selfieCard = document.getElementById("selfie-result-card");
    const btnOpenMag = document.getElementById("btn-open-magazine");

    if (state.selfieTaken) {
      selfieCard.classList.remove("hidden");
    }

    btnSelfie.addEventListener("click", () => {
      state.selfieTaken = true;
      saveState();
      selfieCard.classList.remove("hidden");
      showToast("تم التقاط أجمل صورة سيلفي للذكرى 📸❤️");
      selfieCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });

    btnOpenMag.addEventListener("click", () => {
      state.magPage = 0;
      saveState();
      goToScene("scene-magazine");
    });
  }

  // ==========================================================================
  // SCENE 12: 11-PAGE DYNAMIC DIGITAL MAGAZINE & PDF EXPORT
  // ==========================================================================

  function findOutfitLabel(catalog, id) {
    for (const catKey of Object.keys(catalog)) {
      const found = catalog[catKey].items.find(i => i.id === id);
      if (found) return found.label;
    }
    return "إطلالة مختارة";
  }

  function renderDigitalMagazine() {
    const bookEl = document.getElementById("magazine-book");
    const pillsEl = document.getElementById("mag-chapter-pills");
    const indicatorEl = document.getElementById("mag-page-indicator");
    const bottomCounterEl = document.getElementById("mag-bottom-counter");

    const noorLabels = [
      findOutfitLabel(NOOR_WARDROBE, state.noorOutfit.garment),
      findOutfitLabel(NOOR_WARDROBE, state.noorOutfit.hair),
      findOutfitLabel(NOOR_WARDROBE, state.noorOutfit.shoes),
      state.noorOutfit.bag !== "none" ? findOutfitLabel(NOOR_WARDROBE, state.noorOutfit.bag) : null,
      state.noorOutfit.accessory !== "none" ? findOutfitLabel(NOOR_WARDROBE, state.noorOutfit.accessory) : null
    ].filter(Boolean);

    const najiLabels = [
      findOutfitLabel(NAJI_WARDROBE, state.najiOutfit.top),
      findOutfitLabel(NAJI_WARDROBE, state.najiOutfit.pants),
      state.najiOutfit.jacket !== "none" ? findOutfitLabel(NAJI_WARDROBE, state.najiOutfit.jacket) : null,
      findOutfitLabel(NAJI_WARDROBE, state.najiOutfit.shoes),
      state.najiOutfit.accessory !== "none" ? findOutfitLabel(NAJI_WARDROBE, state.najiOutfit.accessory) : null
    ].filter(Boolean);

    const chosenWaffles = state.waffles
      .map(id => WAFFLES.find(w => w.id === id))
      .filter(Boolean);

    const chosenCute = state.cuteItems
      .map(id => CUTE_ITEMS.find(c => c.id === id))
      .filter(Boolean);

    const chosenGeant = Object.entries(state.geantCart)
      .filter(([, q]) => q > 0)
      .map(([id, q]) => {
        const p = GEANT_PRODUCTS.find(x => x.id === id);
        return p ? { ...p, qty: q } : null;
      })
      .filter(Boolean);

    const totalGeantQty = chosenGeant.reduce((s, i) => s + i.qty, 0);

    const chosenMovie = MOVIES.find(m => m.id === state.movieId);

    const chosenMains = state.mainDishes
      .map(id => MAIN_DISHES.find(m => m.id === id))
      .filter(Boolean);
    const chosenDesserts = state.desserts
      .map(id => DESSERTS.find(d => d.id === id))
      .filter(Boolean);

    const chosenFlowers = Object.entries(state.bouquet)
      .filter(([, q]) => q > 0)
      .map(([id, q]) => {
        const f = FLOWERS.find(x => x.id === id);
        return f ? { ...f, qty: q } : null;
      })
      .filter(Boolean);
    const totalFlowersQty = chosenFlowers.reduce((s, i) => s + i.qty, 0);

    const pages = [
      {
        short: "١. الغلاف",
        html: `
          <div class="mag-cover-box">
            <span class="mag-cover-edition">NOORY ROMANTIC EDITION • إصدار خاص للذكرى</span>
            <h1 class="mag-cover-main-title">يوم مع ملكتي ❤️</h1>
            <p class="mag-cover-subtitle">مجلة تذكارية توثّق أجمل لحظات موعدنا الافتراضي من صهاريج عدن وحتى باب منزلك.</p>
            <div class="dual-characters-stage" style="min-height:220px;">
              <div class="avatar-layered" style="width:130px;height:195px;">${renderNoorHTML()}</div>
              <div class="avatar-layered" style="width:130px;height:195px;">${renderNajiHTML()}</div>
            </div>
            <p style="font-weight:700;color:var(--brown-mid);margin-top:12px;">${state.signedDate || "ذكرى خالدة بين نور وناجي"}</p>
          </div>
        `
      },
      {
        short: "٢. عقد العمر",
        html: `
          <h3 class="mag-page-title">عقد العمر وتوقيع الملكة 📜</h3>
          <div class="contract-body" style="text-align:center;">
            <p class="contract-text" style="font-size:1.3rem;">
              «اتقدم للملكه أجمل واحلى دكتوره عرفتها الدنيا ، بأني أكون سند ووفي لها طول مااحياني الله»
            </p>
          </div>
          <div style="text-align:center;">
            <p class="signature-label">توقيع موافقة الملكه نوري</p>
            ${state.signed
              ? `<svg viewBox="0 0 260 95" style="width:200px;height:74px;margin:6px auto;">
                   <path d="M 198 42 C 196 58, 184 68, 168 66 C 154 64, 148 52, 152 44 C 155 38, 164 42, 160 52 C 154 68, 134 82, 114 78" fill="none" stroke="#6E3B2E" stroke-width="3.6" stroke-linecap="round"/>
                   <path d="M 104 46 C 96 62, 82 78, 62 82" fill="none" stroke="#6E3B2E" stroke-width="3.6" stroke-linecap="round"/>
                   <circle cx="182" cy="30" r="3.4" fill="#6E3B2E"/>
                   <path d="M 206 78 Q 135 66 56 86" fill="none" stroke="#C8A252" stroke-width="2" stroke-linecap="round"/>
                 </svg>
                 <p class="zaghrouta-text" style="font-size:1.3rem;">«لــــولــــولــــولــــولــــيــــيييييييي!!!»</p>`
              : `<p style="color:var(--brown-light);">لم يتم التوقيع بعد</p>`
            }
          </div>
        `
      },
      {
        short: "٣. الإطلالتان",
        html: `
          <h3 class="mag-page-title">إطلالتا الملكة نور وناجي 👗🤵</h3>
          <div class="dual-characters-stage" style="min-height:230px;">
            <div class="char-preview-box">
              <div class="avatar-layered">${renderNoorHTML()}</div>
              <span class="char-name-tag">الملكة نور</span>
            </div>
            <div class="char-preview-box">
              <div class="avatar-layered">${renderNajiHTML()}</div>
              <span class="char-name-tag">ناجي</span>
            </div>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:14px;">
            <div class="dialogue-bubble soft-pink" style="margin:0;">
              <span class="speaker-tag">إطلالة نور:</span>
              <p style="font-size:0.88rem;">${noorLabels.join(" • ")}</p>
            </div>
            <div class="dialogue-bubble warm-gold" style="margin:0;">
              <span class="speaker-tag">إطلالة ناجي:</span>
              <p style="font-size:0.88rem;">${najiLabels.join(" • ")}</p>
            </div>
          </div>
          <div class="dialogue-bubble ivory-card" style="margin-top:12px;">
            «ماااششااءالله الديت بيكون بالمستشفى لاني بموت من جمالك ياملكه 😱»
          </div>
        `
      },
      {
        short: "٤. صهاريج عدن",
        html: `
          <h3 class="mag-page-title">المحطة الأولى: صهاريج عدن في كريتر 🏛️</h3>
          <div class="illustrated-scene-box compact-scene">
            <img src="assets/backgrounds/bg_aden_cisterns.svg" class="scene-bg-img" alt="صهاريج عدن" />
            <div class="scene-couple-overlay">
              <div class="avatar-layered scene-char">${renderNoorHTML()}</div>
              <div class="avatar-layered scene-char">${renderNajiHTML()}</div>
            </div>
          </div>
          <div class="dialogue-bubble soft-pink" style="margin-top:14px;">
            «عدن حلوة بناسها وتاريخها، بس بوجودك يا ملكتي صارت أحلى مكان في الدنيا ✨»
          </div>
        `
      },
      {
        short: "٥. الوافل",
        html: `
          <h3 class="mag-page-title">المحطة الثانية: Snow Cream 🧇</h3>
          <div class="dialogue-bubble warm-gold">«ايش رايك ناكل وافل؟ والحساب عليّ طبعًا ياكوين»</div>
          ${chosenWaffles.length > 0
            ? `<div class="mag-grid-items">
                 ${chosenWaffles.map(w => `
                   <div class="mag-item-card">
                     <img src="${w.img}" alt="${w.name}" />
                     <span>${w.name}</span>
                   </div>
                 `).join("")}
               </div>`
            : `<p class="empty-cart-msg">لم يتم اختيار وافل في هذه المحطة.</p>`
          }
        `
      },
      {
        short: "٦. المتجر اللطيف",
        html: `
          <h3 class="mag-page-title">المحطة الثالثة: مشتريات المتجر اللطيف 🧸</h3>
          ${chosenCute.length > 0
            ? `<div class="mag-grid-items">
                 ${chosenCute.map(c => `
                   <div class="mag-item-card">
                     <img src="${c.img}" alt="${c.name}" />
                     <span>${c.name}</span>
                   </div>
                 `).join("")}
               </div>`
            : `<p class="empty-cart-msg">لم يتم إضافة أغراض من المتجر اللطيف.</p>`
          }
        `
      },
      {
        short: "٧. مشتريات جيان",
        html: `
          <h3 class="mag-page-title">المحطة الرابعة: مشتريات جيان عدن مول 🛒</h3>
          <p style="text-align:center;font-weight:700;color:var(--sage-green);">إجمالي القطع المختارة: ${totalGeantQty} قطعة</p>
          ${chosenGeant.length > 0
            ? `<div class="mag-grid-items">
                 ${chosenGeant.map(g => `
                   <div class="mag-item-card">
                     <img src="${g.img}" alt="${g.name}" />
                     <span>${g.name}</span>
                     <span class="cart-row-qty" style="display:inline-block;margin-top:4px;">الكمية: ${g.qty}</span>
                   </div>
                 `).join("")}
               </div>`
            : `<p class="empty-cart-msg">عربة جيان فارغة.</p>`
          }
        `
      },
      {
        short: "٨. السينما",
        html: `
          <h3 class="mag-page-title">المحطة الخامسة: ليلة السينما 🎬</h3>
          ${chosenMovie
            ? `<div class="cinema-ticket" style="margin-bottom:14px;">
                 <div class="ticket-left">
                   <span class="ticket-kicker">ADEN MALL VIP CINEMA</span>
                   <h4 class="ticket-title">${chosenMovie.title}</h4>
                   <p style="margin:0;font-size:0.9rem;">مقاعد VIP الخاصة: الملكة نور &amp; ناجي</p>
                 </div>
                 <div class="ticket-right">
                   <div class="ticket-barcode"></div>
                   <span class="ticket-code">#NOORY-2026</span>
                 </div>
               </div>
               <div class="dialogue-bubble warm-gold">
                 ${chosenMovie.isEgyptian
                   ? "«ياخي أكره مصر حرام عليك» ← «يالولي عشاني 😔» ← «يحرق أبو مصر واليمن تدللي ياقمر»"
                   : "«الحمدلله ، خفت تختاري المصري وتذوبني عيونك وأوافق»"}
               </div>`
            : `<p class="empty-cart-msg">لم يتم اختيار فيلم بعد.</p>`
          }
        `
      },
      {
        short: "٩. العشاء الفخم",
        html: `
          <h3 class="mag-page-title">المحطتان السادسة والسابعة: العشاء الفخم 🕯️</h3>
          <p style="text-align:center;font-size:0.9rem;color:var(--brown-mid);">بعد الانسحاب التكتيكي من مطعم السمك إلى المطعم الفخم ✨</p>
          ${(chosenMains.length + chosenDesserts.length) > 0
            ? `<div class="mag-grid-items">
                 ${[...chosenMains, ...chosenDesserts].map(item => `
                   <div class="mag-item-card">
                     <img src="${item.img}" alt="${item.name}" />
                     <span>${item.name}</span>
                   </div>
                 `).join("")}
               </div>`
            : `<p class="empty-cart-msg">لم يتم اختيار أطباق بعد.</p>`
          }
          <div class="dialogue-bubble soft-pink" style="margin-top:14px;">
            «كلي الحلا تبعك ، أنا حليت بجمالك وعيونك ياحلوتي»
          </div>
        `
      },
      {
        short: "١٠. باقة الورود",
        html: `
          <h3 class="mag-page-title">المحطة الثامنة: باقة الورود النهائية 💐</h3>
          <div class="bouquet-stage" style="height:245px;">
            <div class="bouquet-stems-layer">${buildVisualBouquetHTML(state.bouquet)}</div>
            <svg class="bouquet-wrap-svg" viewBox="0 0 260 220">
              <polygon points="45,65 215,65 162,208 98,208" fill="#F6E8D5" stroke="#C8A252" stroke-width="2.5" stroke-linejoin="round"/>
              <path d="M 96 146 Q 130 160 164 146" fill="none" stroke="#D97A8F" stroke-width="8" stroke-linecap="round"/>
              <path d="M 130 152 L 106 184 M 130 152 L 154 184" stroke="#D97A8F" stroke-width="6" stroke-linecap="round"/>
            </svg>
          </div>
          <p style="text-align:center;font-weight:700;color:var(--pink-deep);">إجمالي الورود في الباقة: ${totalFlowersQty} وردة</p>
          <ul class="mini-pill-list">
            ${chosenFlowers.map(f => `<li>${f.name} × ${f.qty}</li>`).join("")}
          </ul>
        `
      },
      {
        short: "١١. الوداع والختام",
        html: `
          <h3 class="mag-page-title">صورة السيلفي ومشهد الوداع 🌙❤️</h3>
          <div class="farewell-cards-grid" style="margin-top:10px;">
            <div class="farewell-moment-card">
              <img src="assets/characters/farewell_hug_3d.png" class="farewell-illustration" alt="مشهد الوداع" />
              <span style="font-size:0.86rem;font-weight:700;color:var(--brown-mid);">وداع دافئ عند باب المنزل</span>
            </div>
            <div class="farewell-moment-card">
              <img src="assets/characters/selfie_kiss_3d.png" class="farewell-illustration" alt="صورة السلفي" />
              <span style="font-size:0.86rem;font-weight:700;color:var(--pink-deep);">سيلفي الذكرى مع الباقة 📸</span>
            </div>
          </div>
          <div class="mag-closing-quote">
            «انتهى الديت، بس أتمنى تكون هذه مجرد بداية لأيام كثيرة مع بعض. أحبك يا ملكتي ❤️»
          </div>
        `
      }
    ];

    if (state.magPage < 0) state.magPage = 0;
    if (state.magPage >= pages.length) state.magPage = pages.length - 1;

    pillsEl.innerHTML = pages.map((p, idx) => `
      <button type="button" class="mag-pill-btn ${idx === state.magPage ? "active" : ""}" data-mag-idx="${idx}">
        ${p.short}
      </button>
    `).join("");

    bookEl.innerHTML = pages.map((p, idx) => `
      <article class="mag-page ${idx === state.magPage ? "active-page" : ""}">
        <div class="mag-page-header">
          <span>NOORY • يوم مع ملكتي ❤️</span>
          <span>صفحة ${idx + 1} من ${pages.length}</span>
        </div>
        ${p.html}
      </article>
    `).join("");

    indicatorEl.textContent = `صفحة ${state.magPage + 1} من ${pages.length}`;
    bottomCounterEl.textContent = `${state.magPage + 1} / ${pages.length}`;

    pillsEl.querySelectorAll(".mag-pill-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        state.magPage = parseInt(btn.dataset.magIdx, 10);
        saveState();
        renderDigitalMagazine();
      });
    });
  }

  function initMagazineControls() {
    const btnPrev = document.getElementById("btn-mag-prev");
    const btnNext = document.getElementById("btn-mag-next");
    const btnExport = document.getElementById("btn-export-pdf");
    const printModal = document.getElementById("print-help-modal");
    const btnTriggerPrint = document.getElementById("btn-trigger-print");
    const btnClosePrint = document.getElementById("btn-close-print-help");
    const bookEl = document.getElementById("magazine-book");

    btnPrev.addEventListener("click", () => {
      if (state.magPage > 0) {
        state.magPage -= 1;
        saveState();
        renderDigitalMagazine();
      }
    });

    btnNext.addEventListener("click", () => {
      if (state.magPage < 10) {
        state.magPage += 1;
        saveState();
        renderDigitalMagazine();
      }
    });

    // Touch swipe support on mobile for flipping magazine pages
    let touchStartX = 0;
    bookEl.addEventListener("touchstart", e => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    bookEl.addEventListener("touchend", e => {
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) > 50) {
        // RTL swipe navigation
        if (diff > 0 && state.magPage < 10) {
          state.magPage += 1;
          saveState();
          renderDigitalMagazine();
        } else if (diff < 0 && state.magPage > 0) {
          state.magPage -= 1;
          saveState();
          renderDigitalMagazine();
        }
      }
    }, { passive: true });

    btnExport.addEventListener("click", () => {
      printModal.classList.remove("hidden");
    });

    btnClosePrint.addEventListener("click", () => {
      printModal.classList.add("hidden");
    });

    btnTriggerPrint.addEventListener("click", () => {
      printModal.classList.add("hidden");
      setTimeout(() => {
        window.print();
      }, 180);
    });
  }

  // ==========================================================================
  // GLOBAL NAVIGATION, HEADER & RESTART CONFIRMATION
  // ==========================================================================

  function initGlobalNavigation() {
    document.querySelectorAll("[data-next-scene]").forEach(btn => {
      btn.addEventListener("click", () => {
        goToScene(btn.dataset.nextScene);
      });
    });

    const btnJumpMag = document.getElementById("btn-jump-mag");
    btnJumpMag.addEventListener("click", () => {
      goToScene("scene-magazine");
    });

    const btnRestart = document.getElementById("btn-restart");
    const restartModal = document.getElementById("restart-modal");
    const btnConfirmRestart = document.getElementById("btn-confirm-restart");
    const btnCancelRestart = document.getElementById("btn-cancel-restart");

    btnRestart.addEventListener("click", () => {
      restartModal.classList.remove("hidden");
    });

    btnCancelRestart.addEventListener("click", () => {
      restartModal.classList.add("hidden");
    });

    btnConfirmRestart.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      state = getDefaultState();
      restartModal.classList.add("hidden");
      // Reset UI elements that persist across DOM
      document.getElementById("opening-reply-bubble").classList.add("hidden");
      const btnNo = document.getElementById("btn-open-no");
      btnNo.textContent = "لا";
      btnNo.style.transform = "";
      btnNo.dataset.tx = "0";
      btnNo.dataset.ty = "0";

      const pad = document.getElementById("signature-pad");
      pad.classList.remove("signed");
      document.getElementById("signature-placeholder").classList.remove("hidden");
      const sigSvg = document.getElementById("signature-svg");
      sigSvg.classList.add("hidden");
      sigSvg.classList.remove("animate");
      document.getElementById("contract-seal").classList.add("hidden");
      document.getElementById("zaghrouta-box").classList.add("hidden");
      document.getElementById("dressup-confirm-result").classList.add("hidden");
      document.getElementById("selfie-result-card").classList.add("hidden");

      initDressupScene();
      initStop2Waffles();
      initStop3CuteStore();
      initStop4Geant();
      initStop5Cinema();
      initStop7LuxuryRestaurant();
      initStop8FlowerShop();

      goToScene("scene-opening");
      showToast("تمت إعادة التجربة من البداية 🌹");
    });
  }

  // ==========================================================================
  // BOOTSTRAP APPLICATION
  // ==========================================================================

  document.addEventListener("DOMContentLoaded", () => {
    initOpeningScene();
    initContractScene();
    initDressupScene();
    initStop2Waffles();
    initStop3CuteStore();
    initStop4Geant();
    initStop5Cinema();
    initStop7LuxuryRestaurant();
    initStop8FlowerShop();
    initFarewellScene();
    initMagazineControls();
    initGlobalNavigation();

    // Restore saved session if user previously started
    if (state.currentScene && state.currentScene !== "scene-opening") {
      goToScene(state.currentScene);
      showToast("تمت استعادة رحلتك المحفوظة يا ملكتي ❤️");
    } else {
      syncAllCharacterAvatars();
    }
  });
})();
