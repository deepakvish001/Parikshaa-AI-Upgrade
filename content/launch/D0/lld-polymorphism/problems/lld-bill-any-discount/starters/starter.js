class Discount {
  amountOff(total) {
    throw new Error("write amountOff in your class");
  }
}

class FlatOff extends Discount {
  constructor(amount, least) {
    super(); // TODO
  }

  amountOff(total) {
    return 0;
  }
}

class PercentOff extends Discount {
  constructor(percent, cap) {
    super(); // TODO
  }

  amountOff(total) {
    return 0;
  }
}

class Bill {
  addItem(price, quantity) {} // TODO
  addDiscount(discount) {}
  total() {
    return 0;
  }

  payable() {
    return 0;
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
