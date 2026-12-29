class DiscountRule {
  amountOff(goods) {
    throw new Error("write amountOff in your class");
  }
}

class BulkRule extends DiscountRule {
  constructor(least, percent) {
    super(); // TODO
  }

  amountOff(goods) {
    return 0;
  }
}

class Shop {
  #cart = [];
  #bills = [];
  constructor(rule) {}
  changeRule(rule) {} // the rule is still written into the methods below
  add(item, cost, pieces) {
    this.#cart.push({ item, rupees: cost * pieces });
  }

  cartTotal() {
    let goods = 0;
    for (const line of this.#cart) goods += line.rupees;
    if (goods >= 500) goods -= Math.floor((goods * 10) / 100);
    return goods;
  }

  checkout() {
    if (this.#cart.length === 0) return 0;
    let goods = 0;
    for (const line of this.#cart) goods += line.rupees;
    if (goods >= 500) goods -= Math.floor((goods * 10) / 100);
    this.#bills.push({ lines: this.#cart, paid: goods });
    this.#cart = [];
    return this.#bills.length;
  }

  paid(number) {
    return number <= this.#bills.length ? this.#bills[number - 1].paid : 0;
  }

  refund(number, item) {
    if (number > this.#bills.length) return 0;
    const bill = this.#bills[number - 1];
    const rest = bill.lines.filter((line) => line.item !== item);
    if (rest.length === bill.lines.length) return 0;
    let left = 0;
    for (const line of rest) left += line.rupees;
    if (left >= 500) left -= Math.floor((left * 10) / 100);
    const back = Math.max(0, bill.paid - left);
    bill.lines = rest;
    bill.paid -= back;
    return back;
  }
}

// ---- The program around your classes. ----
class FlatRule extends DiscountRule {
  constructor(amount) {
    super();
    this.amount = amount;
  }

  amountOff(goods) {
    return Math.min(this.amount, goods);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const shop = new Shop(new BulkRule(500, 10));
for (const row of rows.slice(1)) {
  const [what, a, b, c] = row.trim().split(" ");
  if (what === "bulk") shop.changeRule(new BulkRule(Number(a), Number(b)));
  else if (what === "flat") shop.changeRule(new FlatRule(Number(a)));
  else if (what === "add") shop.add(a, Number(b), Number(c));
  else if (what === "cart") out.push(shop.cartTotal());
  else if (what === "checkout") out.push(shop.checkout());
  else if (what === "paid") out.push(shop.paid(Number(a)));
  else out.push(shop.refund(Number(a), b));
}

console.log(out.join("\n"));
