class Terms {
  mayStart(wanted, available) {
    throw new Error("write mayStart in your class");
  }
  restWaits() {
    throw new Error("write restWaits in your class");
  }
}

class Tape {
  trade(buyId, sellId, price, quantity) {
    throw new Error("write trade in your class");
  }
}

class Stay extends Terms {
  mayStart() {
    return true;
  }
  restWaits() {
    return true;
  }
}

class NowOnly extends Terms {
  mayStart() {
    return true;
  }
  restWaits() {
    return false;
  }
}

class AllNow extends Terms {
  mayStart(wanted, available) {
    return available >= wanted;
  }
  restWaits() {
    return false;
  }
}

class Order {
  constructor(id, side, price, quantity) {
    this.id = id;
    this.side = side;
    this.price = price;
    this.left = quantity; // 0 as soon as it does not wait any more
  }
}

/** The waiting orders of one side, in the order in which they trade. */
class Side {
  #direction; // 1: a low price is good, -1: a high one
  #orders = [];
  constructor(direction) {
    this.#direction = direction;
  }
  #goodEnough(price, limit) {
    return this.#direction * price <= this.#direction * limit;
  }
  add(order) {
    let i = 0;
    while (i < this.#orders.length && this.#goodEnough(this.#orders[i].price, order.price)) i++;
    this.#orders.splice(i, 0, order);
  }
  remove(order) {
    this.#orders.splice(this.#orders.indexOf(order), 1);
  }
  accepted(limit) {
    return this.#orders.filter((o) => this.#goodEnough(o.price, limit));
  }
  levels() {
    const sums = new Map();
    for (const o of this.#orders) sums.set(o.price, (sums.get(o.price) ?? 0) + o.left);
    return [...sums].map(([price, quantity]) => `${price}:${quantity}`);
  }
}

class OrderBook {
  #tape;
  #buyers = new Side(-1);
  #sellers = new Side(1);
  #orders = new Map();
  constructor(tape) {
    this.#tape = tape;
  }
  buy(id, price, quantity, terms) {
    return this.#place(new Order(id, this.#buyers, price, quantity), this.#sellers, terms);
  }
  sell(id, price, quantity, terms) {
    return this.#place(new Order(id, this.#sellers, price, quantity), this.#buyers, terms);
  }
  #place(order, other, terms) {
    if (this.#orders.has(order.id)) return -1;
    this.#orders.set(order.id, order);
    const wanted = order.left;
    const accepted = other.accepted(order.price);
    const available = accepted.reduce((sum, o) => sum + o.left, 0);
    if (!terms.mayStart(wanted, available)) {
      order.left = 0;
      return 0;
    }
    for (const old of accepted) {
      if (order.left === 0) break;
      this.#trade(order, old);
    }
    const traded = wanted - order.left;
    if (order.left > 0 && terms.restWaits()) order.side.add(order);
    else order.left = 0;
    return traded;
  }
  #trade(order, old) {
    const quantity = Math.min(order.left, old.left);
    order.left -= quantity;
    old.left -= quantity;
    if (old.left === 0) old.side.remove(old);
    const [buyer, seller] = order.side === this.#buyers ? [order, old] : [old, order];
    this.#tape.trade(buyer.id, seller.id, old.price, quantity);
  }
  left(id) {
    return this.#orders.get(id)?.left ?? 0;
  }
  cancel(id) {
    const left = this.left(id);
    if (left > 0) {
      const order = this.#orders.get(id);
      order.side.remove(order);
      order.left = 0;
    }
    return left;
  }
  change(id, quantity) {
    const left = this.left(id);
    if (left === 0) return false;
    const order = this.#orders.get(id);
    order.left = quantity;
    if (quantity > left) {
      order.side.remove(order);
      order.side.add(order);
    }
    return true;
  }
  bids() {
    return this.#buyers.levels();
  }
  asks() {
    return this.#sellers.levels();
  }
}

// ---- The program around your classes. ----
class AtLeast extends Terms {
  constructor(least) {
    super();
    this.least = least;
  }
  mayStart(wanted, available) {
    return available >= Math.min(this.least, wanted);
  }
  restWaits() {
    return true;
  }
}

class Paper extends Tape {
  lines = [];
  trade(buyId, sellId, price, quantity) {
    this.lines.push(`${buyId}:${sellId}:${price}:${quantity}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const papers = [new Paper(), new Paper()];
const books = papers.map((p) => new OrderBook(p));
const kinds = { stay: Stay, now: NowOnly, all: AllNow, least: AtLeast };
let k = 0;
for (const row of rows.slice(1)) {
  const [name, id, a, b, how, n] = row.trim().split(" ");
  const book = books[k];
  if (name === "share") k = Number(id) - 1;
  else if (name === "buy" || name === "sell") out.push(book[name](id, Number(a), Number(b), new kinds[how](Number(n))));
  else if (name === "change") out.push(book.change(id, Number(a)) ? "yes" : "no");
  else if (name === "left" || name === "cancel") out.push(book[name](id));
  else out.push((name === "tape" ? papers[k].lines.splice(0) : book[name]()).join(" ") || "-");
}
console.log(out.join("\n"));
