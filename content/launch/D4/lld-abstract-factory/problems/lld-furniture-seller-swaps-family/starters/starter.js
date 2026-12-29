// JavaScript has no interfaces. A Piece is any object with label() and price().
class Collection {
  makeChair() {
    throw new Error("write makeChair in your class");
  }

  makeTable() {
    throw new Error("write makeTable in your class");
  }

  makeSofa() {
    throw new Error("write makeSofa in your class");
  }
}

class WoodCollection extends Collection {
  constructor(polish) {
    super(); // TODO: also write the class of the pieces
  }

  makeChair() {
    return null;
  }

  makeTable() {
    return null;
  }

  makeSofa() {
    return null;
  }
}

class SteelCollection extends Collection {
  constructor(percent) {
    super();
  }

  makeChair() {
    return null;
  }

  makeTable() {
    return null;
  }

  makeSofa() {
    return null;
  }
}

class Seller {
  constructor(collection) {}
  want(kind) {
    return false;
  }

  changeTo(collection) {
    return false;
  }

  order() {
    return [];
  }

  total() {
    return 0;
  }

  close() {
    return 0;
  }

  closed(k) {
    return [];
  }
}

// ---- The program around your classes. ----
class OwnCollection extends Collection {
  made = 0;
  constructor(word, price, missing) {
    super();
    this.word = word;
    this.price = price;
    this.missing = missing;
  }

  make(kind) {
    if (kind === this.missing) return null;
    const label = `${this.word}-${kind}-${++this.made}`;
    return { label: () => label, price: () => this.price };
  }

  makeChair() {
    return this.make("chair");
  }

  makeTable() {
    return this.make("table");
  }

  makeSofa() {
    return this.make("sofa");
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const show = (labels) => {
  out.push(labels.join(" ") || "-");
  labels.push("mine");
};

const say = (yes) => out.push(yes ? "yes" : "no");
const seller = new Seller(new WoodCollection(0));
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  if (name === "wood") say(seller.changeTo(new WoodCollection(Number(a))));
  else if (name === "steel") say(seller.changeTo(new SteelCollection(Number(a))));
  else if (name === "own") say(seller.changeTo(new OwnCollection(a, Number(b), c)));
  else if (name === "want") say(seller.want(a));
  else if (name === "order") show(seller.order());
  else if (name === "closed") show(seller.closed(Number(a)));
  else out.push(name === "total" ? seller.total() : seller.close());
}

console.log(out.join("\n"));
