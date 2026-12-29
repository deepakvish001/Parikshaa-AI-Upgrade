class TaxTable {
  rate(category) {
    throw new Error("write rate in your class");
  }
}

class RateTable extends TaxTable {
  setRate(category, percent) {} // TODO
  rate(category) {
    return 0;
  }
}

class BillCalculator {
  constructor(table) {}
  add(category, price) {
    return false;
  }

  tax() {
    return 0;
  }

  total() {
    return 0;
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
