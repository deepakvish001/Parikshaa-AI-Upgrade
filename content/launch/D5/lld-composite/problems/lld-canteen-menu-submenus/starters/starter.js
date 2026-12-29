class Entry {
  name() {
    throw new Error("write name in your class");
  }

  lines(depth) {
    throw new Error("write lines in your class");
  }

  find(path) {
    throw new Error("write find in your class");
  }
}

class Dish extends Entry {
  constructor(name, price) {
    super(); // TODO
  }

  name() {
    return "";
  }

  lines(depth) {
    return [];
  }

  find(path) {
    return null;
  }
}

class Menu extends Entry {
  constructor(name) {
    super();
  }

  add(entry) {
    return false;
  }

  name() {
    return "";
  }

  lines(depth) {
    return [];
  }

  find(path) {
    return null;
  }
}

// ---- The program around your classes. ----
class Combo extends Entry {
  constructor(name, price, free) {
    super();
    this.label = name;
    this.price = price;
    this.free = new Dish(free, 0);
  }

  name() {
    return this.label;
  }

  lines(depth) {
    const dots = ".".repeat(depth);
    return [`${dots}${this.label} ${this.price}`, `${dots}with ${this.free.name()}`];
  }

  find(path) {
    if (path.length === 0) return this;
    return path.length === 1 && path[0] === this.free.name() ? this.free : null;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const root = new Menu("canteen");
for (const row of rows.slice(1)) {
  const [name, where, label, price, free] = row.trim().split(" ");
  const path = where === "-" ? [] : where.split("/");
  const spot = root.find(path);
  if (name === "show") {
    if (!spot) out.push("nowhere");
    else out.push("at " + (path.join("/") || "-"), ...spot.lines(0));
  } else if (!(spot instanceof Menu)) {
    out.push("nowhere");
  } else {
    let entry = new Menu(label);
    if (name === "dish") entry = new Dish(label, Number(price));
    if (name === "combo") entry = new Combo(label, Number(price), free);
    out.push(spot.add(entry) ? "added" : "taken");
  }
}

console.log(out.join("\n"));
