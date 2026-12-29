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
  constructor(name, kind, percent) {
    super(); // TODO
  }

  name() {
    return "";
  }

  applies(kind, amount) {
    return false;
  }

  tax(kind, amount) {
    return 0;
  }

  stops() {
    return false;
  }
}

class FreeBelow extends TaxRule {
  constructor(name, limit) {
    super();
  }

  name() {
    return "";
  }

  applies(kind, amount) {
    return false;
  }

  tax(kind, amount) {
    return 0;
  }

  stops() {
    return false;
  }
}

class TaxEngine {
  addRule(rule) {
    return false; // there is no place for it yet
  }

  addRuleBefore(rule, name) {
    return false;
  }

  taxOn(kind, amount) {
    if (amount < 100) return 0;
    if (kind === "food") return Math.floor((amount * 5) / 100);
    if (kind === "gadget") return Math.floor((amount * 18) / 100);
    return 0;
  }

  trail(kind, amount) {
    if (amount < 100) return ["small"];
    return kind === "food" || kind === "gadget" ? [kind] : [];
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
