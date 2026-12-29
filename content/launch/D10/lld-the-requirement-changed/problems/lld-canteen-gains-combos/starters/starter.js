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
  constructor(name, needs, price) {
    super(); // TODO: a deal with a fixed price
  }

  name() {
    return "";
  }

  needs() {
    return new Map();
  }

  cost(separate) {
    return 0;
  }
}

class Canteen {
  constructor() {
    this.prices = new Map();
    this.orders = new Map(); // order -> Map of item to plates
    this.closedTotals = new Map();
    this.closedReceipts = new Map();
  }

  setPrice(item, price) {
    this.prices.set(item, price);
  }

  addDeal(deal) {} // new: not known to the canteen yet
  add(order, item, count) {
    if (this.closedTotals.has(order) || !this.prices.has(item)) return false;
    if (!this.orders.has(order)) this.orders.set(order, new Map());
    const plates = this.orders.get(order);
    plates.set(item, (plates.get(item) ?? 0) + count);
    return true;
  }

  remove(order, item, count) {
    if (this.closedTotals.has(order) || !this.orders.has(order)) return false;
    const plates = this.orders.get(order);
    const have = plates.get(item) ?? 0;
    if (have < count) return false;
    if (have === count) plates.delete(item);
    else plates.set(item, have - count);
    return true;
  }

  total(order) {
    if (this.closedTotals.has(order)) return this.closedTotals.get(order);
    if (!this.orders.has(order)) return 0;
    let amount = 0;
    for (const [item, count] of this.orders.get(order)) amount += this.prices.get(item) * count;
    return amount;
  }

  receipt(order) {
    if (this.closedReceipts.has(order)) return [...this.closedReceipts.get(order)];
    if (!this.orders.has(order)) return [];
    const lines = [];
    for (const [item, count] of this.orders.get(order)) {
      lines.push(`${item}:${count}:${this.prices.get(item) * count}`);
    }

    return lines;
  }

  close(order) {
    if (this.closedTotals.has(order) || !this.orders.has(order)) return false;
    const amount = this.total(order);
    const lines = this.receipt(order);
    this.closedTotals.set(order, amount);
    this.closedReceipts.set(order, lines);
    return true;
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
