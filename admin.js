// ── Image Store (persists to localStorage) ──
const KEY_HOME = 'side-table-hero';
const KEY_PRODUCT = 'side-table-product';

function getImageStore() {
  try { return JSON.parse(localStorage.getItem('side-table-images') || '{}'); }
  catch { return {}; }
}
function setImageStore(store) {
  localStorage.setItem('side-table-images', JSON.stringify(store));
}

function getHeroImage() {
  var store = getImageStore();
  return store[KEY_HOME] || 'hero-home.png';
}
function setHeroImage(base64) {
  var store = getImageStore();
  store[KEY_HOME] = base64;
  setImageStore(store);
}
function resetHeroImage() {
  var store = getImageStore();
  delete store[KEY_HOME];
  setImageStore(store);
}

function getProductImage() {
  var store = getImageStore();
  return store[KEY_PRODUCT] || 'product.png';
}
function setProductImage(base64) {
  var store = getImageStore();
  store[KEY_PRODUCT] = base64;
  setImageStore(store);
}
function resetProductImage() {
  var store = getImageStore();
  delete store[KEY_PRODUCT];
  setImageStore(store);
}

// ── Carousel Image Store ──
var KEY_CAROUSEL = 'side-table-carousel';
var CAROUSEL_DEFAULTS = ['hero-home.png', 'carousel-2.png', 'carousel-3.png'];

function getCarouselImages() {
  try {
    var raw = localStorage.getItem(KEY_CAROUSEL);
    if (raw) {
      var arr = JSON.parse(raw);
      if (arr.length > 0) { return arr; }
    }
  } catch(e) {}
  return CAROUSEL_DEFAULTS.slice();
}
function setCarouselImages(arr) {
  localStorage.setItem(KEY_CAROUSEL, JSON.stringify(arr));
}
function resetCarouselImages() {
  localStorage.removeItem(KEY_CAROUSEL);
}

// ── Text Store ──
const DEFAULTS = {
  // Home page
  homeSectionTitle: '设计理念',
  homeBadge: '2026 夏季新品',
  homeTitle1: '北欧胡桃木边几',
  homeTitle2: '布鲁姆系列',
  homeActionText: '查看详情',
  homeFeature1Icon: '🪵',
  homeFeature1Title: '北美 FAS 级黑胡桃木',
  homeFeature1Desc: '精选优质原材，每块木材纹理独一无二',
  homeFeature2Icon: '✨',
  homeFeature2Title: '手工拉丝黄铜底座',
  homeFeature2Desc: '12 道手工工序，呈现温润哑光质感',
  homeFeature3Icon: '🌿',
  homeFeature3Title: '零甲醛安全涂装',
  homeFeature3Desc: '德国欧诗木木蜡油，食品接触级标准',
  homeFeature4Icon: '📐',
  homeFeature4Title: '斯堪的纳维亚设计',
  homeFeature4Desc: '极简线条与功能美学的完美平衡',
  homePreviewTitle: '布鲁姆 · 胡桃木边几',
  homePreviewHint: '即刻探索完整产品细节 →',
  homePreviewPrice: '¥1,280',

  // Product page
  brand: 'MUBEIKI · 木北记',
  productBadge: '新品首发',
  productTitle: '北欧胡桃木边几 · 布鲁姆',
  productSubtitle: '北美FAS级黑胡桃木 / 拉丝黄铜几何底座 / 斯堪的纳维亚极简设计',
  priceCurrent: '¥1,280',
  priceOriginal: '¥1,680',
  priceTag: '7.6折',
  descDetail: '选用北美 FAS 级黑胡桃木，木纹细腻流畅，保留天然纹理的独特美感。表面采用德国欧诗木木蜡油涂装，零甲醛、可接触食物级安全标准。几何黄铜底座经过 12 道手工拉丝工艺，呈现温润的哑光质感。既是沙发旁的边几，也能作为床头柜或植物台——一件融入空间的安静家具。',
  descCare: '避免长时间阳光直射，以防木材变色。清洁时使用柔软干布轻轻擦拭，切勿使用湿布或化学清洁剂。建议每半年涂抹一次木蜡油，保持木材润泽。黄铜底座会随着时间自然氧化成更深的色调，这是材料的自然魅力。',
  descShipping: '全国 200+ 城市免费配送入户，下单后 3-7 个工作日送达。支持开箱验货后再签收。享受 7 天无理由退换，1 年质保。专属客服在线时间每日 9:00-22:00。',

  // Specs
  specSize: '45 cm',
  specHeight: '55 cm',
  specWood: '北美黑胡桃木',
  specBase: '拉丝黄铜 / 钢',
  specWeight: '6.8 kg',
  specLoad: '30 kg',

  // Logo
  logo: 'MUBEIKI · 木北记',

  // Profile page — 我的
  profileName: '家具爱好者',
  profileTag: '普通会员',
  profileStatFavLabel: '收藏',
  profileStatFootLabel: '足迹',
  profileStatCouponLabel: '优惠券',
  profileGroup1Title: '我的服务',
  profileGroup2Title: '其他',
  profileMenuOrderTitle: '我的订单',
  profileMenuOrderBadge: '查看全部',
  profileMenuOrderToast: '暂无订单记录',
  profileMenuAddressTitle: '收货地址',
  profileMenuAddressToast: '地址管理功能开发中',
  profileMenuFavTitle: '我的收藏',
  profileMenuAITitle: 'AI 智能客服',
  profileMenuAIBadge: '在线',
  profileMenuAdminTitle: '内容管理后台',
  profileMenuAboutTitle: '关于木北记',
  profileMenuAboutBadge: 'v1.0',
  profileMenuAboutToast: '木北记 v1.0 · 北欧家居生活品牌',
  profileStatFootToast: '浏览足迹功能开发中',
  profileStatCouponToast: '暂无可用优惠券',
};

function getTextStore() {
  try { return JSON.parse(localStorage.getItem('side-table-texts') || '{}'); }
  catch { return {}; }
}
function setTextStore(store) {
  localStorage.setItem('side-table-texts', JSON.stringify(store));
}

function getText(key) {
  var store = getTextStore();
  return (key in store) ? store[key] : (DEFAULTS[key] || '');
}
function setText(key, value) {
  var store = getTextStore();
  store[key] = value;
  setTextStore(store);
}
function resetAllTexts() {
  localStorage.removeItem('side-table-texts');
}

// ── Password Auth Store ──
var ADMIN_KEY = 'side-table-admin-pass';
var ADMIN_SESSION = 'side-table-admin-session';
var DEFAULT_PASSWORD = '123456';

function hashString(str) {
  var hash = 0;
  for (var i = 0; i < str.length; i++) {
    var char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return 'wb_' + Math.abs(hash).toString(36);
}

// Migrate old default password (12346 → 123456)
(function() {
  var oldHash = localStorage.getItem(ADMIN_KEY);
  if (oldHash && oldHash === hashString('12346')) {
    localStorage.removeItem(ADMIN_KEY);
  }
})();

function getStoredPassword() {
  return localStorage.getItem(ADMIN_KEY) || hashString(DEFAULT_PASSWORD);
}

function verifyPassword(input) {
  return hashString(input) === getStoredPassword();
}

function changePassword(oldPass, newPass) {
  if (!verifyPassword(oldPass)) return false;
  localStorage.setItem(ADMIN_KEY, hashString(newPass));
  return true;
}

function resetPassword() {
  localStorage.removeItem(ADMIN_KEY);
}

function isAdminLoggedIn() {
  return sessionStorage.getItem(ADMIN_SESSION) === '1';
}

function adminLogin(password) {
  if (verifyPassword(password)) {
    sessionStorage.setItem(ADMIN_SESSION, '1');
    return true;
  }
  return false;
}

function adminLogout() {
  sessionStorage.removeItem(ADMIN_SESSION);
}

// ── Multi-Product Store ──
var PRODUCTS_KEY = 'side-table-products-v1';

function getProducts() {
  try { return JSON.parse(localStorage.getItem(PRODUCTS_KEY) || '[]'); }
  catch { return []; }
}
function saveProducts(arr) {
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(arr));
}
function addProduct(p) {
  p.id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  p.createdAt = Date.now();
  var arr = getProducts();
  arr.push(p);
  saveProducts(arr);
  return p.id;
}
function updateProduct(id, data) {
  var arr = getProducts();
  var idx = arr.findIndex(function(p) { return p.id === id; });
  if (idx >= 0) { Object.assign(arr[idx], data); saveProducts(arr); return true; }
  return false;
}
function deleteProduct(id) {
  var arr = getProducts().filter(function(p) { return p.id !== id; });
  saveProducts(arr);
}
function getProduct(id) {
  return getProducts().find(function(p) { return p.id === id; }) || null;
}
function getProductsByCategory(cat) {
  return getProducts().filter(function(p) { return p.category === cat; });
}

// Seed default product
(function seedDefaults() {
  var arr = getProducts();
  if (arr.length > 0) return;
  addProduct({
    category: 'side-table',
    name: '北欧胡桃木边几 · 布鲁姆',
    subtitle: '北美FAS级黑胡桃木 / 拉丝黄铜几何底座 / 斯堪的纳维亚极简设计',
    price: '¥1,280',
    priceOriginal: '¥1,680',
    priceTag: '7.6折',
    badge: '新品首发',
    image: 'product.png',
    specs: { size:'45 cm', height:'55 cm', wood:'北美黑胡桃木', base:'拉丝黄铜 / 钢', weight:'6.8 kg', load:'30 kg' },
    descDetail: '选用北美 FAS 级黑胡桃木，木纹细腻流畅，保留天然纹理的独特美感。表面采用德国欧诗木木蜡油涂装，零甲醛、可接触食物级安全标准。几何黄铜底座经过 12 道手工拉丝工艺，呈现温润的哑光质感。既是沙发旁的边几，也能作为床头柜或植物台——一件融入空间的安静家具。',
    descCare: '避免长时间阳光直射，以防木材变色。清洁时使用柔软干布轻轻擦拭，切勿使用湿布或化学清洁剂。建议每半年涂抹一次木蜡油，保持木材润泽。黄铜底座会随着时间自然氧化成更深的色调，这是材料的自然魅力。',
    descShipping: '全国 200+ 城市免费配送入户，下单后 3-7 个工作日送达。支持开箱验货后再签收。享受 7 天无理由退换，1 年质保。专属客服在线时间每日 9:00-22:00。'
  });
})();

// ── Cart Store ──
function getCart() {
  try { return JSON.parse(localStorage.getItem('side-table-cart') || '[]'); }
  catch { return []; }
}
function setCart(items) {
  localStorage.setItem('side-table-cart', JSON.stringify(items));
}
function cartAdd(name, variant, price, image) {
  var cart = getCart();
  var existing = cart.find(function(i) { return i.name === name && i.variant === variant; });
  if (existing) { existing.quantity++; }
  else { cart.push({ id: Date.now(), name: name, variant: variant, price: price, quantity: 1, image: image }); }
  setCart(cart);
  return cart;
}
function cartRemove(id) {
  var cart = getCart().filter(function(i) { return i.id !== id; });
  setCart(cart);
  return cart;
}
function cartUpdateQty(id, delta) {
  var cart = getCart();
  var item = cart.find(function(i) { return i.id === id; });
  if (!item) return cart;
  item.quantity += delta;
  if (item.quantity <= 0) cart = cart.filter(function(i) { return i.id !== id; });
  setCart(cart);
  return cart;
}
function cartClear() { setCart([]); }
function cartCount() {
  var cart = getCart();
  return cart.reduce(function(s, i) { return s + i.quantity; }, 0);
}
