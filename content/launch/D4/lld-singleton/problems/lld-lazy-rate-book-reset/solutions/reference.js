class Disk {
  static rates = new Map();
  static reads = 0;
  static readAll() {
    Disk.reads += 1;
    return Disk.rates;
  }
}

class RateBook {
  static #one = null;
  #rates;
  constructor() {
    this.#rates = new Map(Disk.readAll());
  }
  static getInstance() {
    if (RateBook.#one === null) RateBook.#one = new RateBook();
    return RateBook.#one;
  }
  static isMade() {
    return RateBook.#one !== null;
  }
  static resetForTests() {
    RateBook.#one = null;
  }
  rate(item) {
    return this.#rates.get(item) ?? 0;
  }
  change(item, rate) {
    this.#rates.set(item, rate);
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let kept = null;
for (const row of rows.slice(1)) {
  const [name, item, r] = row.trim().split(" ");
  if (name === "disk") Disk.rates.set(item, Number(r));
  else if (name === "ask") out.push(RateBook.getInstance().rate(item));
  else if (name === "change") RateBook.getInstance().change(item, Number(r));
  else if (name === "made") out.push(RateBook.isMade() ? "yes" : "no");
  else if (name === "reset") RateBook.resetForTests();
  else if (name === "reads") out.push(Disk.reads);
  else if (name === "keep") kept = RateBook.getInstance();
  else if (name === "kept") out.push(kept.rate(item));
  else out.push(kept === RateBook.getInstance() ? "yes" : "no");
}
console.log(out.join("\n"));
