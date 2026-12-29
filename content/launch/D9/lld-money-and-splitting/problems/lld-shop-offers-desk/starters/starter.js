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
  put(item, price, count) {} // TODO
  take(item, count) {
    return false;
  }

  count(item) {
    return 0;
  }

  price(item) {
    return 0;
  }

  total() {
    return 0;
  }
}

class FreeUnits extends Offer {
  constructor(name, item, buy, free) {
    super();
  }

  name() {
    return "";
  }

  saving(basket) {
    return 0;
  }
}

class ItemPercent extends Offer {
  constructor(name, item, percent) {
    super();
  }

  name() {
    return "";
  }

  saving(basket) {
    return 0;
  }
}

class PairPrice extends Offer {
  constructor(name, first, second, price) {
    super();
  }

  name() {
    return "";
  }

  saving(basket) {
    return 0;
  }
}

class OfferDesk {
  addOffer(group, offer) {}
  endOffer(name) {
    return false;
  }

  bill(basket) {
    return [];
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
