class Line {
  constructor(item, price, quantity) {
    this.item = item;
    this.price = price;
    this.quantity = quantity;
  }
}

class Order {
  #lines = [];
  #find(item) {
    return this.#lines.find((x) => x.item === item);
  }
  addItem(item, price, quantity) {
    const line = this.#find(item);
    if (line) line.quantity += quantity;
    else this.#lines.push(new Line(item, price, quantity));
  }
  setQuantity(item, quantity) {
    const line = this.#find(item);
    if (!line) return false;
    line.quantity = quantity;
    if (quantity === 0) this.#lines = this.#lines.filter((x) => x !== line);
    return true;
  }
  total() {
    return this.#lines.reduce((sum, x) => sum + x.price * x.quantity, 0);
  }
  lines() {
    return this.#lines.map((x) => new Line(x.item, x.price, x.quantity));
  }
  copy() {
    const other = new Order();
    other.#lines = this.lines();
    return other;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const orders = new Map();
for (const row of rows.slice(1)) {
  const [name, o, word, x, y] = row.trim().split(" ");
  if (!orders.has(o)) orders.set(o, new Order());
  const order = orders.get(o);
  if (name === "add") order.addItem(word, Number(x), Number(y));
  else if (name === "set") out.push(order.setQuantity(word, Number(x)) ? "yes" : "no");
  else if (name === "total") out.push(order.total());
  else if (name === "show") out.push(order.lines().map((l) => `${l.item}:${l.price}:${l.quantity}`).join(" ") || "-");
  else if (name === "scribble") {
    const lines = order.lines();
    for (const l of lines) l.quantity = 0;
    lines.length = 0;
  } else orders.set(word, order.copy());
}
console.log(out.join("\n"));
