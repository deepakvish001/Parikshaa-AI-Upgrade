class BasketView {
  count(item) {
    throw new Error("write count in your class");
  }
  price(item) {
    throw new Error("write price in your class");
  }
  total() {
    throw new Error("write total in your class");
  }
}

class Offer {
  name() {
    throw new Error("write name in your class");
  }
  saving(basket) {
    throw new Error("write saving in your class");
  }
}

class Basket extends BasketView {
  #units = new Map();
  #prices = new Map();
  put(item, price, count) {
    this.#units.set(item, this.count(item) + count);
    this.#prices.set(item, price);
  }
  take(item, count) {
    if (this.count(item) < count) return false;
    this.#units.set(item, this.count(item) - count);
    return true;
  }
  count(item) {
    return this.#units.get(item) ?? 0;
  }
  price(item) {
    return this.count(item) > 0 ? this.#prices.get(item) : 0;
  }
  total() {
    let sum = 0;
    for (const [item, units] of this.#units) sum += units * this.#prices.get(item);
    return sum;
  }
}

class NamedOffer extends Offer {
  #name;
  constructor(name) {
    super();
    this.#name = name;
  }
  name() {
    return this.#name;
  }
}

class FreeUnits extends NamedOffer {
  #item;
  #buy;
  #free;
  constructor(name, item, buy, free) {
    super(name);
    this.#item = item;
    this.#buy = buy;
    this.#free = free;
  }
  saving(basket) {
    const sets = Math.floor(basket.count(this.#item) / (this.#buy + this.#free));
    return sets * this.#free * basket.price(this.#item);
  }
}

class ItemPercent extends NamedOffer {
  #item;
  #percent;
  constructor(name, item, percent) {
    super(name);
    this.#item = item;
    this.#percent = percent;
  }
  saving(basket) {
    return Math.floor((basket.count(this.#item) * basket.price(this.#item) * this.#percent) / 100);
  }
}

class PairPrice extends NamedOffer {
  #first;
  #second;
  #price;
  constructor(name, first, second, price) {
    super(name);
    this.#first = first;
    this.#second = second;
    this.#price = price;
  }
  saving(basket) {
    const pairs = Math.min(basket.count(this.#first), basket.count(this.#second));
    return pairs * Math.max(0, basket.price(this.#first) + basket.price(this.#second) - this.#price);
  }
}

class OfferDesk {
  #groups = new Map();
  addOffer(group, offer) {
    if (!this.#groups.has(group)) this.#groups.set(group, []);
    this.#groups.get(group).push(offer);
  }
  endOffer(name) {
    for (const offers of this.#groups.values()) {
      const at = offers.findIndex((offer) => offer.name() === name);
      if (at < 0) continue;
      offers.splice(at, 1);
      return true;
    }
    return false;
  }
  bill(basket) {
    let left = basket.total();
    const words = [`total:${left}`];
    for (const group of [...this.#groups.keys()].sort()) {
      let name = "";
      let best = 0;
      for (const offer of this.#groups.get(group)) {
        const saving = offer.saving(basket);
        if (saving > best) [name, best] = [offer.name(), saving];
      }
      best = Math.min(best, left);
      if (best > 0) words.push(`${name}:${best}`);
      left -= best;
    }
    words.push(`pay:${left}`);
    return words;
  }
}

// ---- The program around your classes. ----
class BigBasket extends Offer {
  constructor(name, least, amount) {
    super();
    Object.assign(this, { title: name, least, amount });
  }
  name() {
    return this.title;
  }
  saving(basket) {
    return basket.total() >= this.least ? this.amount : 0;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const desk = new OfferDesk();
const baskets = new Map([["main", new Basket()]]);
let basket = baskets.get("main");
for (const row of rows.slice(1)) {
  const [name, a, b, c, d, e] = row.trim().split(" ");
  if (name === "basket") {
    if (!baskets.has(a)) baskets.set(a, new Basket());
    basket = baskets.get(a);
  } else if (name === "put") basket.put(a, Number(b), Number(c));
  else if (name === "take") out.push(basket.take(a, Number(b)) ? "yes" : "no");
  else if (name === "free") desk.addOffer(a, new FreeUnits(b, c, Number(d), Number(e)));
  else if (name === "percent") desk.addOffer(a, new ItemPercent(b, c, Number(d)));
  else if (name === "pair") desk.addOffer(a, new PairPrice(b, c, d, Number(e)));
  else if (name === "big") desk.addOffer(a, new BigBasket(b, Number(c), Number(d)));
  else if (name === "end") out.push(desk.endOffer(a) ? "yes" : "no");
  else out.push(desk.bill(basket).join(" "));
}
console.log(out.join("\n"));
