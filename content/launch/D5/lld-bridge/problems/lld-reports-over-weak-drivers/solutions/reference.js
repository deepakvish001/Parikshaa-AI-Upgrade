class Row {
  constructor(day, item, amount) {
    this.day = day;
    this.item = item;
    this.amount = amount;
  }
}

class Driver {
  save(row) {
    throw new Error("write save in your class");
  }
  readAll() {
    throw new Error("write readAll in your class");
  }
  can(skill) {
    throw new Error("write can in your class");
  }
  readDays(from, to) {
    throw new Error("write readDays in your class");
  }
  sumDays(from, to) {
    throw new Error("write sumDays in your class");
  }
}

class Report {
  #driver;
  constructor(driver) {
    this.#driver = driver;
  }
  record(day, item, amount) {
    this.#driver.save(new Row(day, item, amount));
  }
  rowsBetween(from, to) {
    if (this.#driver.can("days")) return this.#driver.readDays(from, to);
    return this.#driver.readAll().filter((row) => from <= row.day && row.day <= to);
  }
  totalBetween(from, to) {
    if (this.#driver.can("sum")) return this.#driver.sumDays(from, to);
    return this.rowsBetween(from, to).reduce((sum, row) => sum + row.amount, 0);
  }
  lines(from, to) {
    throw new Error("write lines in your class");
  }
}

class TotalReport extends Report {
  lines(from, to) {
    const now = this.totalBetween(from, to);
    return [`now:${now}`, `before:${this.#before(from, to)}`];
  }
  #before(from, to) {
    const start = from - (to - from + 1);
    const end = from - 1;
    return end < 1 ? 0 : this.totalBetween(Math.max(1, start), end);
  }
}

class TopReport extends Report {
  #count;
  constructor(driver, count) {
    super(driver);
    this.#count = count;
  }
  lines(from, to) {
    const sums = new Map();
    for (const row of this.rowsBetween(from, to)) sums.set(row.item, (sums.get(row.item) ?? 0) + row.amount);
    const best = [...sums.keys()].sort().sort((a, b) => sums.get(b) - sums.get(a));
    return best.slice(0, this.#count).map((item) => `${item}:${sums.get(item)}`);
  }
}

// ---- The program around your classes. ----
class Shelf extends Driver {
  constructor(name, skills) {
    super();
    this.name = name;
    this.skills = new Set(skills);
    this.rows = [];
  }
  save(row) {
    this.rows.push(row);
  }
  can(skill) {
    return this.skills.has(skill);
  }
  readAll() {
    out.push(`${this.name} readAll ${this.rows.length}`);
    return this.rows;
  }
  days(skill, from, to) {
    if (!this.can(skill)) throw new Error("this driver cannot " + skill);
    return this.rows.filter((row) => from <= row.day && row.day <= to);
  }
  readDays(from, to) {
    const found = this.days("days", from, to);
    out.push(`${this.name} readDays ${found.length}`);
    return found;
  }
  sumDays(from, to) {
    const found = this.days("sum", from, to);
    out.push(`${this.name} sumDays`);
    return found.reduce((sum, row) => sum + row.amount, 0);
  }
}

const show = (rows) => rows.map((r) => `${r.day}/${r.item}/${r.amount}`).join(" ") || "-";
const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const drivers = new Map();
const reports = new Map();
for (const line of lines.slice(1)) {
  const [name, key, a, b, c] = line.trim().split(" ");
  if (name === "driver") drivers.set(key, new Shelf(key, a === "both" ? ["days", "sum"] : [a]));
  else if (name === "learn") drivers.get(key).skills.add(a);
  else if (name === "total") reports.set(key, new TotalReport(drivers.get(a)));
  else if (name === "top") reports.set(key, new TopReport(drivers.get(a), Number(b)));
  else if (name === "sale") reports.get(key).record(Number(a), b, Number(c));
  else {
    let answer;
    if (name === "lines") answer = reports.get(key).lines(Number(a), Number(b)).join(" ") || "-";
    else if (name === "rows") answer = show(reports.get(key).rowsBetween(Number(a), Number(b)));
    else if (name === "sum") answer = reports.get(key).totalBetween(Number(a), Number(b));
    else answer = show(drivers.get(key).rows);
    out.push(answer);
  }
}
console.log(out.join("\n"));
