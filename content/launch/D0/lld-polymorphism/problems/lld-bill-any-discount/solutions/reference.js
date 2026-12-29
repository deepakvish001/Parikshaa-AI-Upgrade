class Discount {
  amountOff(total) {
    throw new Error("write amountOff in your class");
  }
}

class FlatOff extends Discount {
  #amount;
  #least;
  constructor(amount, least) {
    super();
    this.#amount = amount;
    this.#least = least;
  }
  amountOff(total) {
    return total >= this.#least ? this.#amount : 0;
  }
}

class PercentOff extends Discount {
  #percent;
  #cap;
  constructor(percent, cap) {
    super();
    this.#percent = percent;
    this.#cap = cap;
  }
  amountOff(total) {
    return Math.min(this.#cap, Math.floor((total * this.#percent) / 100));
  }
}

class Bill {
  #total = 0;
  #discounts = [];
  addItem(price, quantity) {
    this.#total += price * quantity;
  }
  addDiscount(discount) {
    this.#discounts.push(discount);
  }
  total() {
    return this.#total;
  }
  payable() {
    const off = this.#discounts.reduce((sum, d) => sum + d.amountOff(this.#total), 0);
    return Math.max(0, this.#total - off);
  }
}

// ---- The program around your classes. ----
class RoundDown extends Discount {
  constructor(step) {
    super();
    this.step = step;
  }
  amountOff(total) {
    return total % this.step;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let bill = new Bill();
for (const row of rows.slice(1)) {
  const [name, ...rest] = row.trim().split(" ");
  const [a, b] = rest.map(Number);
  if (name === "new") bill = new Bill();
  else if (name === "item") bill.addItem(a, b);
  else if (name === "flat") bill.addDiscount(new FlatOff(a, b));
  else if (name === "percent") bill.addDiscount(new PercentOff(a, b));
  else if (name === "round") bill.addDiscount(new RoundDown(a));
  else out.push(name === "total" ? bill.total() : bill.payable());
}
console.log(out.join("\n"));
