class DiscountRule {
  amountOff(goods) {
    throw new Error("write amountOff in your class");
  }
}

class BulkRule extends DiscountRule {
  #least;
  #percent;
  constructor(least, percent) {
    super();
    this.#least = least;
    this.#percent = percent;
  }
  amountOff(goods) {
    return goods >= this.#least ? Math.floor((goods * this.#percent) / 100) : 0;
  }
}

function price(lines, rule) {
  const goods = lines.reduce((sum, line) => sum + line.rupees, 0);
  return goods - rule.amountOff(goods);
}

class Bill {
  #lines;
  #rule;
  #paid;
  constructor(lines, rule) {
    this.#lines = lines;
    this.#rule = rule;
    this.#paid = price(lines, rule);
  }
  paid() {
    return this.#paid;
  }
  refund(item) {
    const rest = this.#lines.filter((line) => line.item !== item);
    if (rest.length === this.#lines.length) return 0;
    const back = Math.max(0, this.#paid - price(rest, this.#rule));
    this.#lines = rest;
    this.#paid -= back;
    return back;
  }
}

class Shop {
  #rule;
  #cart = [];
  #bills = [];
  constructor(rule) {
    this.#rule = rule;
  }
  changeRule(rule) {
    this.#rule = rule;
  }
  add(item, cost, pieces) {
    this.#cart.push({ item, rupees: cost * pieces });
  }
  cartTotal() {
    return price(this.#cart, this.#rule);
  }
  checkout() {
    if (this.#cart.length === 0) return 0;
    this.#bills.push(new Bill(this.#cart, this.#rule));
    this.#cart = [];
    return this.#bills.length;
  }
  paid(number) {
    return number <= this.#bills.length ? this.#bills[number - 1].paid() : 0;
  }
  refund(number, item) {
    return number <= this.#bills.length ? this.#bills[number - 1].refund(item) : 0;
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
