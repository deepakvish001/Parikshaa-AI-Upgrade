class Line {
  constructor(name, price, quantity) {
    this.name = name;
    this.price = price;
    this.quantity = quantity;
  }
}

class Cart {
  constructor() {} // TODO
  add(name, price, quantity) {
    return false;
  }

  change(name, quantity) {
    return false;
  }

  remove(name) {
    return false;
  }

  total() {
    return 0;
  }

  lines() {
    return [];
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
