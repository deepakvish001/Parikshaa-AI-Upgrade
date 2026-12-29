class Line {
  constructor(item, price, quantity) {
    this.item = item;
    this.price = price;
    this.quantity = quantity;
  }
}

class Order {
  addItem(item, price, quantity) {} // TODO
  setQuantity(item, quantity) {
    return false;
  }

  total() {
    return 0;
  }

  lines() {
    return [];
  }

  copy() {
    return new Order();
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
