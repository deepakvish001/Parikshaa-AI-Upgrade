class Dish {
  price() {
    throw new Error("write price in your class");
  }
  label() {
    throw new Error("write label in your class");
  }
}

class Dosa extends Dish {
  #kind;
  #cost;
  constructor(kind, cost) {
    super();
    this.#kind = kind;
    this.#cost = cost;
  }
  price() {
    return this.#cost;
  }
  label() {
    return this.#kind;
  }
}

class Topping extends Dish {
  #inside;
  #word;
  #cost;
  constructor(inside, word, cost) {
    super();
    this.#inside = inside;
    this.#word = word;
    this.#cost = cost;
  }
  price() {
    return this.#inside.price() + this.#cost;
  }
  label() {
    return `${this.#inside.label()}+${this.#word}`;
  }
}

class Family extends Dish {
  #inside;
  constructor(inside) {
    super();
    this.#inside = inside;
  }
  price() {
    return 2 * this.#inside.price();
  }
  label() {
    return `family(${this.#inside.label()})`;
  }
}

// ---- The program around your classes. ----
let board = 50;

class Special extends Dish {
  price() {
    return board;
  }
  label() {
    return "special";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const dishes = new Map();
for (const row of rows.slice(1)) {
  const [name, x, y, word, cost] = row.trim().split(" ");
  if (name === "dosa") dishes.set(x, new Dosa(y, Number(word)));
  else if (name === "special") dishes.set(x, new Special());
  else if (name === "board") board = Number(x);
  else if (name === "top") dishes.set(x, new Topping(dishes.get(y), word, Number(cost)));
  else if (name === "family") dishes.set(x, new Family(dishes.get(y)));
  else out.push(name === "price" ? dishes.get(x).price() : dishes.get(x).label());
}
console.log(out.join("\n"));
