class Weighed {
  name() {
    throw new Error("write name in your class");
  }
  grams() {
    throw new Error("write grams in your class");
  }
}

class Parcel extends Weighed {
  #name;
  #grams;
  constructor(name, grams) {
    super();
    this.#name = name;
    this.#grams = grams;
  }
  name() {
    return this.#name;
  }
  grams() {
    return this.#grams;
  }
}

class Sack extends Weighed {
  #name;
  #kilos;
  constructor(name, kilos) {
    super();
    this.#name = name;
    this.#kilos = kilos;
  }
  name() {
    return this.#name;
  }
  grams() {
    return this.#kilos * 1000;
  }
}

class Crate extends Weighed {
  #name;
  #bottles;
  #each;
  constructor(name, bottles, each) {
    super();
    this.#name = name;
    this.#bottles = bottles;
    this.#each = each;
  }
  name() {
    return this.#name;
  }
  grams() {
    return this.#bottles * this.#each + 500;
  }
}

class Shelf {
  #items = [];
  add(item) {
    this.#items.push(item);
  }
  names() {
    return [...this.#items].sort((a, b) => a.grams() - b.grams()).map((item) => item.name());
  }
  heaviest() {
    let best = null;
    for (const item of this.#items) if (!best || item.grams() > best.grams()) best = item;
    return best ? best.name() : "";
  }
}

// ---- The program around your classes. ----
class Bucket extends Weighed {
  constructor(name) {
    super();
    this.label = name;
    this.water = 0;
  }
  name() {
    return this.label;
  }
  grams() {
    return 500 + this.water;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const buckets = new Map();
let shelf = new Shelf();
for (const row of rows.slice(1)) {
  const [word, name, ...rest] = row.trim().split(" ");
  const [a, b] = rest.map(Number);
  if (word === "new") shelf = new Shelf();
  else if (word === "parcel") shelf.add(new Parcel(name, a));
  else if (word === "sack") shelf.add(new Sack(name, a));
  else if (word === "crate") shelf.add(new Crate(name, a, b));
  else if (word === "bucket") {
    buckets.set(name, new Bucket(name));
    shelf.add(buckets.get(name));
  } else if (word === "pour") buckets.get(name).water += a;
  else if (word === "names") out.push(shelf.names().join(" ") || "-");
  else out.push(shelf.heaviest() || "-");
}
console.log(out.join("\n"));
