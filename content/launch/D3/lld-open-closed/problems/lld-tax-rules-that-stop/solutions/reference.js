class TaxRule {
  name() {
    throw new Error("write name in your class");
  }
  applies(kind, amount) {
    throw new Error("write applies in your class");
  }
  tax(kind, amount) {
    throw new Error("write tax in your class");
  }
  stops() {
    throw new Error("write stops in your class");
  }
}

class PercentTax extends TaxRule {
  #name;
  #kind;
  #percent;
  constructor(name, kind, percent) {
    super();
    this.#name = name;
    this.#kind = kind;
    this.#percent = percent;
  }
  name() {
    return this.#name;
  }
  applies(kind, amount) {
    return kind === this.#kind;
  }
  tax(kind, amount) {
    return Math.floor((amount * this.#percent) / 100);
  }
  stops() {
    return false;
  }
}

class FreeBelow extends TaxRule {
  #name;
  #limit;
  constructor(name, limit) {
    super();
    this.#name = name;
    this.#limit = limit;
  }
  name() {
    return this.#name;
  }
  applies(kind, amount) {
    return amount < this.#limit;
  }
  tax(kind, amount) {
    return 0;
  }
  stops() {
    return true;
  }
}

class TaxEngine {
  #rules = [];
  addRule(rule) {
    return this.#insert(this.#rules.length, rule);
  }
  addRuleBefore(rule, name) {
    return this.#insert(this.#place(name), rule);
  }
  taxOn(kind, amount) {
    return this.#counted(kind, amount).reduce((sum, rule) => sum + rule.tax(kind, amount), 0);
  }
  trail(kind, amount) {
    return this.#counted(kind, amount).map((rule) => rule.name());
  }
  #counted(kind, amount) {
    const counted = [];
    for (const rule of this.#rules) {
      if (!rule.applies(kind, amount)) continue;
      counted.push(rule);
      if (rule.stops()) break;
    }
    return counted;
  }
  #place(name) {
    return this.#rules.findIndex((rule) => rule.name() === name);
  }
  #insert(place, rule) {
    if (place < 0 || this.#place(rule.name()) >= 0) return false;
    this.#rules.splice(place, 0, rule);
    return true;
  }
}

// ---- The program around your classes. ----
class Cess extends TaxRule {
  static asked = 0;
  constructor(name, from, flat, stop) {
    super();
    this.label = name;
    this.from = from;
    this.flat = flat;
    this.stop = stop;
  }
  name() {
    return this.label;
  }
  applies(kind, amount) {
    Cess.asked++;
    return amount >= this.from;
  }
  tax(kind, amount) {
    return this.flat;
  }
  stops() {
    return this.stop;
  }
}

const make = {
  percent: (name, kind, percent) => new PercentTax(name, kind, Number(percent)),
  free: (name, limit) => new FreeBelow(name, Number(limit)),
  cess: (name, from, flat, stop) => new Cess(name, Number(from), Number(flat), stop === "yes"),
};
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let engine = new TaxEngine();
for (const row of rows.slice(1)) {
  const [command, ...a] = row.trim().split(" ");
  if (command === "new") {
    engine = new TaxEngine();
    Cess.asked = 0;
  } else if (command === "asked") out.push(Cess.asked);
  else if (command === "tax") out.push(engine.taxOn(a[0], Number(a[1])));
  else if (command === "trail") out.push(engine.trail(a[0], Number(a[1])).join(" ") || "-");
  else {
    const rule = make[command](...a.slice(1));
    out.push((a[0] === "-" ? engine.addRule(rule) : engine.addRuleBefore(rule, a[0])) ? "yes" : "no");
  }
}
console.log(out.join("\n"));
