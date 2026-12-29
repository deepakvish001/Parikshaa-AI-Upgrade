class TaxTable {
  rate(category) {
    throw new Error("write rate in your class");
  }
}

class RateTable extends TaxTable {
  #rates = new Map();
  setRate(category, percent) {
    this.#rates.set(category, percent);
  }
  rate(category) {
    return this.#rates.has(category) ? this.#rates.get(category) : -1;
  }
}

class BillCalculator {
  #table;
  #things = [];
  constructor(table) {
    this.#table = table;
  }
  add(category, price) {
    if (this.#table.rate(category) < 0) return false;
    this.#things.push({ category, price });
    return true;
  }
  tax() {
    return this.#things.reduce((sum, t) => sum + Math.floor((t.price * this.#table.rate(t.category)) / 100), 0);
  }
  total() {
    return this.#things.reduce((sum, t) => sum + t.price, this.tax());
  }
}

// ---- The program around your classes. ----
class HolidayTable extends TaxTable {
  constructor(table) {
    super();
    this.table = table;
  }
  rate(category) {
    const full = this.table.rate(category);
    return full < 0 ? full : Math.floor(full / 2);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let table, bills;
function fresh() {
  table = new RateTable();
  bills = { 1: new BillCalculator(table), 2: new BillCalculator(new HolidayTable(table)) };
}
fresh();
for (const row of rows.slice(1)) {
  const [name, x, y, z] = row.trim().split(" ");
  if (name === "new") fresh();
  else if (name === "rate") table.setRate(x, Number(y));
  else if (name === "add") out.push(bills[x].add(y, Number(z)) ? "yes" : "no");
  else out.push(name === "tax" ? bills[x].tax() : bills[x].total());
}
console.log(out.join("\n"));
