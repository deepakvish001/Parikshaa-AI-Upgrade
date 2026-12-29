class Dish {
  price() {
    throw new Error("write price in your class");
  }

  label() {
    throw new Error("write label in your class");
  }
}

class Dosa extends Dish {
  constructor(kind, cost) {
    super(); // TODO
  }

  price() {
    return 0;
  }

  label() {
    return "";
  }
}

class Topping extends Dish {
  constructor(inside, word, cost) {
    super();
  }

  price() {
    return 0;
  }

  label() {
    return "";
  }
}

class Family extends Dish {
  constructor(inside) {
    super();
  }

  price() {
    return 0;
  }

  label() {
    return "";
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
