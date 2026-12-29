class Stock {
  count(item) {
    throw new Error("write this method in your class");
  }
  change(item, by) {
    throw new Error("write this method in your class");
  }
}

class Counter {
  static #MOST_IN_ONE_SALE = 10;
  #stock;
  constructor(stock) {
    this.#stock = stock;
  }
  left(item) {
    return Math.max(0, this.#stock.count(item));
  }
  sell(item, n) {
    if (n > Counter.#MOST_IN_ONE_SALE) return "limit";
    const there = this.#stock.count(item);
    if (there < 0) return "unknown";
    if (there < n) return "short";
    this.#stock.change(item, -n);
    return "sold";
  }
  restock(item, n) {
    if (this.#stock.count(item) < 0) return "unknown";
    this.#stock.change(item, n);
    return "ok";
  }
  useStock(stock) {
    this.#stock = stock;
  }
}

// ---- The program around your classes. ----
class Shelf extends Stock {
  items = new Map();
  counts = 0;
  changes = 0;
  count(item) {
    this.counts++;
    return this.items.get(item) ?? -1;
  }
  change(item, by) {
    this.changes++;
    this.items.set(item, this.items.get(item) + by);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const shelves = { a: new Shelf(), b: new Shelf() };
const counters = { 1: new Counter(shelves.a), 2: new Counter(shelves.a) };
for (const row of rows.slice(1)) {
  const [command, who, item, n] = row.trim().split(" ");
  if (command === "put") shelves[who].items.set(item, Number(n));
  else if (command === "left") out.push(counters[who].left(item));
  else if (command === "sell") out.push(counters[who].sell(item, Number(n)));
  else if (command === "restock") out.push(counters[who].restock(item, Number(n)));
  else if (command === "use") counters[who].useStock(shelves[item]);
  else out.push(`${shelves[who].counts} ${shelves[who].changes}`);
}
console.log(out.join("\n"));
