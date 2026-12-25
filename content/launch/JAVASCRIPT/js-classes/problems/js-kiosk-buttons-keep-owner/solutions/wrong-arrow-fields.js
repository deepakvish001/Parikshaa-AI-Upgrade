class Kiosk {
  #name;
  #left;
  #sold = 0;
  constructor(name, seats) {
    this.#name = name;
    this.#left = seats;
    this.sell = (k) => this.#sellNow(k);

    this.refund = this.refund.bind(this);
    this.report = this.report.bind(this);
  }
  #sellNow(k) {
    if (k > this.#left) return `only ${this.#left} left`;
    this.#left -= k;
    this.#sold += k;
    return `sold ${k} left ${this.#left}`;
  }
  sell(k) {
    return this.#sellNow(k);
  }
  refund(k) {
    if (k > this.#sold) return `only ${this.#sold} sold`;
    this.#sold -= k;
    this.#left += k;
    return `back ${k} left ${this.#left}`;
  }
  report() {
    return `${this.#name} sold ${this.#sold} left ${this.#left}`;
  }
}

class Premium extends Kiosk {
  sell(k) {
    return "VIP " + super.sell(k);
  }
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [n, q] = lines[0].split(" ").map(Number);
const kiosks = [];
for (let i = 1; i <= n; i++) {
  const [type, name, seats] = lines[i].split(" ");
  kiosks.push(new (type === "P" ? Premium : Kiosk)(name, Number(seats)));
}
const buttons = [];
const out = [];
for (let i = 0; i < q; i++) {
  const w = lines[1 + n + i].split(" ");
  if (w[0] === "take") buttons.push(kiosks[w[1] - 1][w[2]]);
  else if (w[0] === "press") {
    const press = buttons[w[1] - 1];
    out.push(press(Number(w[2])));
  } else if (w[0] === "borrow") out.push(buttons[w[1] - 1].call(kiosks[w[2] - 1], Number(w[3])));
  else if (w[0] === "direct") out.push(kiosks[w[1] - 1][w[2]](Number(w[3])));
  else out.push(w.slice(3).map(Number).map(kiosks[w[1] - 1].sell).join("; "));
}
console.log(out.join("\n"));
