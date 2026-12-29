class Ledger {
  #total = 0;
  add(amount) {
    this.#total += amount;
  }
  total() {
    return this.#total;
  }
}

class Shop {
  constructor(orders, refunds, ledger) {
    this.orders = orders;
    this.refunds = refunds;
    this.ledger = ledger;
  }
}

// A catalog has priceOf(item), a messenger has send(customer, text).
class OrderDesk {
  #catalog;
  #ledger;
  #messenger;
  constructor(catalog, ledger, messenger) {
    this.#catalog = catalog;
    this.#ledger = ledger;
    this.#messenger = messenger;
  }
  order(customer, item, count) {
    const price = this.#catalog.priceOf(item);
    if (price === 0) return -1;
    const cost = price * count;
    this.#ledger.add(cost);
    this.#messenger.send(customer, `paid ${cost}`);
    return cost;
  }
}

class RefundDesk {
  #ledger;
  #messenger;
  constructor(ledger, messenger) {
    this.#ledger = ledger;
    this.#messenger = messenger;
  }
  refund(customer, amount) {
    if (amount > this.#ledger.total()) return false;
    this.#ledger.add(-amount);
    this.#messenger.send(customer, `back ${amount}`);
    return true;
  }
}

function wireShop(catalog, messenger) {
  const ledger = new Ledger();
  return new Shop(new OrderDesk(catalog, ledger, messenger), new RefundDesk(ledger, messenger), ledger);
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const prices = { north: new Map(), south: new Map() };
const shops = {};
for (const name of ["north", "south"]) {
  const catalog = { priceOf: (item) => prices[name].get(item) || 0 };
  shops[name] = wireShop(catalog, { send: (customer, text) => out.push(`${name} ${customer} ${text}`) });
}
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "price") prices[a[0]].set(a[1], Number(a[2]));
  else if (name === "order") out.push(shops[a[0]].orders.order(a[1], a[2], Number(a[3])));
  else if (name === "refund") out.push(shops[a[0]].refunds.refund(a[1], Number(a[2])) ? "yes" : "no");
  else if (name === "total") out.push(shops[a[0]].ledger.total());
  else {
    const ledger = new Ledger();
    let sent = 0;
    const desk = new OrderDesk({ priceOf: () => Number(a[0]) }, ledger, { send: () => sent++ });
    const cost = desk.order("test", "thing", Number(a[1]));
    out.push(`${cost} ${ledger.total()} ${sent}`);
  }
}
console.log(out.join("\n"));
