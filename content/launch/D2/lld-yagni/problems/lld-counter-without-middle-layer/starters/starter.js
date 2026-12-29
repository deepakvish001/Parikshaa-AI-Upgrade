class Stock {
  count(item) {
    throw new Error("write this method in your class");
  }

  change(item, by) {
    throw new Error("write this method in your class");
  }
}

class StockGateway {
  #stock;
  constructor(stock) {
    this.#stock = stock;
  }

  count(item) {
    return this.#stock.count(item);
  }

  change(item, by) {
    this.#stock.change(item, by);
  }
}

class StockService {
  static MOST_IN_ONE_SALE = 10;
  #gateway;
  constructor(stock) {
    this.#gateway = new StockGateway(stock);
  }

  allows(n) {
    return n <= StockService.MOST_IN_ONE_SALE;
  }

  knows(item) {
    return this.#gateway.count(item) >= 0;
  }

  left(item) {
    return this.knows(item) ? this.#gateway.count(item) : 0;
  }

  change(item, by) {
    this.#gateway.change(item, by);
  }
}

class Counter {
  // TODO: talk to the stock directly, and make useStock work
  #stock;
  #service;
  constructor(stock) {
    this.#stock = stock;
    this.#service = new StockService(stock);
  }

  left(item) {
    return this.#service.left(item);
  }

  sell(item, n) {
    if (!this.#service.allows(n)) return "limit";
    if (!this.#service.knows(item)) return "unknown";
    if (this.#service.left(item) < n) return "short";
    this.#service.change(item, -n);
    return "sold";
  }

  restock(item, n) {
    if (!this.#service.knows(item)) return "unknown";
    this.#service.change(item, n);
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
