class Packable {
  weight() {
    throw new Error("write weight in your class");
  }
}

class Item extends Packable {
  #grams;
  constructor(grams) {
    super();
    this.#grams = grams;
  }
  weight() {
    return this.#grams;
  }
}

class Box extends Packable {
  #grams;
  #things = [];
  constructor(grams) {
    super();
    this.#grams = grams;
  }
  put(thing) {
    this.#things.push(thing);
  }
  weight() {
    return this.#things.reduce((sum, t) => sum + t.weight(), this.#grams);
  }
}

// ---- The program around your classes. ----
class Bottle extends Packable {
  constructor(grams) {
    super();
    this.grams = grams;
  }
  pour(grams) {
    this.grams += grams;
  }
  weight() {
    return this.grams;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const things = new Map();
for (const row of rows.slice(1)) {
  const [name, key, arg] = row.trim().split(" ");
  if (name === "item") things.set(key, new Item(Number(arg)));
  else if (name === "box") things.set(key, new Box(Number(arg)));
  else if (name === "bottle") things.set(key, new Bottle(Number(arg)));
  else if (name === "pour") things.get(key).pour(Number(arg));
  else if (name === "put") things.get(arg).put(things.get(key));
  else out.push(things.get(key).weight());
}
console.log(out.join("\n"));
