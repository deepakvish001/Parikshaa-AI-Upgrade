class Line {
  constructor(name, price, quantity) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }
}

class Cart {
  static #MOST = 20;
  #lines = new Map();
  add(name, price, quantity) {
    const line = this.#lines.get(name);
    const pieces = quantity + (line ? line.quantity : 0);
    if (pieces > Cart.#MOST) return false;
    if (line) {
      line.price = price;
      line.quantity = pieces;
    } else {
      this.#lines.set(name, new Line(name, price, pieces));
    }
    return true;
  }
  change(name, quantity) {
    if (!this.#lines.has(name) || quantity > Cart.#MOST) return false;
    if (quantity === 0) return this.remove(name);
    this.#lines.get(name).quantity = quantity;
    return true;
  }
  remove(name) {
    return this.#lines.delete(name);
  }
  total() {
    return [...this.#lines.values()].reduce((sum, line) => sum + line.price * line.quantity, 0);
  }
  lines() {
    return [...this.#lines.values()].map((line) => new Line(line.name, line.price, line.quantity));
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const cart = new Cart();
let mine = [];
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  if (name === "add") out.push(cart.add(a, Number(b), Number(c)) ? "yes" : "no");
  else if (name === "change") out.push(cart.change(a, Number(b)) ? "yes" : "no");
  else if (name === "remove") out.push(cart.remove(a) ? "yes" : "no");
  else if (name === "total") out.push(cart.total());
  else if (name === "edit") {
    if (Number(a) <= mine.length) mine[Number(a) - 1].quantity = Number(b);
  } else if (name === "empty") mine.length = 0;
  else {
    if (name === "lines") mine = cart.lines();
    out.push(mine.map((x) => `${x.name}:${x.price}:${x.quantity}`).join(" ") || "-");
  }
}
console.log(out.join("\n"));
