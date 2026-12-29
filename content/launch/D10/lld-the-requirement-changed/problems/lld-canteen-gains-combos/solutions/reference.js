class Deal {
  name() {
    throw new Error("write name in your class");
  }
  needs() {
    throw new Error("write needs in your class");
  }
  cost(separate) {
    throw new Error("write cost in your class");
  }
}

class Combo extends Deal {
  #name;
  #needs;
  #price;
  constructor(name, needs, price) {
    super();
    this.#name = name;
    this.#needs = new Map(needs);
    this.#price = price;
  }
  name() {
    return this.#name;
  }
  needs() {
    return new Map(this.#needs);
  }
  cost(separate) {
    return this.#price;
  }
}

class Canteen {
  #prices = new Map();
  #deals = [];
  #orders = new Map(); // order -> Map of item to plates
  #closed = new Map(); // order -> its lines, fixed
  setPrice(item, price) {
    this.#prices.set(item, price);
  }
  addDeal(deal) {
    this.#deals.push(deal);
  }
  add(order, item, count) {
    if (this.#closed.has(order) || !this.#prices.has(item)) return false;
    if (!this.#orders.has(order)) this.#orders.set(order, new Map());
    const plates = this.#orders.get(order);
    plates.set(item, (plates.get(item) ?? 0) + count);
    return true;
  }
  remove(order, item, count) {
    if (this.#closed.has(order) || !this.#orders.has(order)) return false;
    const plates = this.#orders.get(order);
    const have = plates.get(item) ?? 0;
    if (have < count) return false;
    if (have === count) plates.delete(item);
    else plates.set(item, have - count);
    return true;
  }
  total(order) {
    return this.#lines(order).reduce((sum, line) => sum + line.amount, 0);
  }
  receipt(order) {
    return this.#lines(order).map((line) => `${line.name}:${line.count}:${line.amount}`);
  }
  close(order) {
    if (this.#closed.has(order) || !this.#orders.has(order)) return false;
    this.#closed.set(order, this.#lines(order));
    return true;
  }
  #lines(order) {
    if (this.#closed.has(order)) return this.#closed.get(order);
    const left = new Map(this.#orders.get(order) ?? []);
    const lines = [];
    for (const deal of this.#deals) {
      const needs = [...deal.needs()];
      const times = Math.min(...needs.map(([item, n]) => Math.floor((left.get(item) ?? 0) / n)));
      if (times === 0) continue;
      const separate = needs.reduce((sum, [item, n]) => sum + this.#prices.get(item) * n, 0);
      const cost = deal.cost(separate);
      if (cost >= separate) continue;
      for (const [item, n] of needs) left.set(item, left.get(item) - times * n);
      lines.push({ name: deal.name(), count: times, amount: times * cost });
    }
    for (const [item, count] of left) {
      if (count > 0) lines.push({ name: item, count, amount: count * this.#prices.get(item) });
    }
    return lines;
  }
}

// ---- The program around your classes. ----
class PercentDeal extends Deal {
  constructor(name, needs, percent) {
    super();
    this.title = name;
    this.plates = new Map(needs);
    this.percent = percent;
  }
  name() {
    return this.title;
  }
  needs() {
    return new Map(this.plates);
  }
  cost(separate) {
    return separate - Math.floor((separate * this.percent) / 100);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const yes = (done) => out.push(done ? "yes" : "no");
const canteen = new Canteen();
const needs = new Map(); // one map, used again for every deal
for (const row of rows.slice(1)) {
  const [command, ...a] = row.trim().split(" ");
  if (command === "price") canteen.setPrice(a[0], Number(a[1]));
  else if (command === "combo" || command === "percent") {
    needs.clear();
    for (let i = 3; i < a.length; i += 2) needs.set(a[i], Number(a[i + 1]));
    const Kind = command === "combo" ? Combo : PercentDeal;
    canteen.addDeal(new Kind(a[0], needs, Number(a[1])));
  } else if (command === "add") yes(canteen.add(a[0], a[1], Number(a[2])));
  else if (command === "remove") yes(canteen.remove(a[0], a[1], Number(a[2])));
  else if (command === "close") yes(canteen.close(a[0]));
  else if (command === "total") out.push(canteen.total(a[0]));
  else out.push(canteen.receipt(a[0]).join(" ") || "-");
}
console.log(out.join("\n"));
