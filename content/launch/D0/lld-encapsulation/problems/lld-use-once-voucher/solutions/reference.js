class Voucher {
  #code;
  #worth;
  #state = "fresh";
  #wrong = 0;
  constructor(code, worth) {
    this.#code = code;
    this.#worth = worth;
  }
  redeem(attempt) {
    if (this.#state !== "fresh") return 0;
    if (attempt === this.#code) {
      this.#state = "used";
      return this.#worth;
    }
    this.#wrong++;
    if (this.#wrong === 3) this.#state = "blocked";
    return 0;
  }
  state() {
    return this.#state;
  }
  label() {
    return "*".repeat(this.#code.length - 2) + this.#code.slice(-2);
  }
  sameCode(other) {
    return this.#code === other.#code;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const vouchers = new Map();
for (const row of rows.slice(1)) {
  const [name, who, a, b] = row.trim().split(" ");
  if (name === "make") {
    vouchers.set(who, new Voucher(a, Number(b)));
    continue;
  }
  const voucher = vouchers.get(who);
  if (name === "redeem") out.push(voucher.redeem(a));
  else if (name === "same") out.push(voucher.sameCode(vouchers.get(a)) ? "yes" : "no");
  else out.push(name === "state" ? voucher.state() : voucher.label());
}
console.log(out.join("\n"));
