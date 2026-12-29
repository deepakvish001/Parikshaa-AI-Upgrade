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

class PricedPiece {
  #label;
  #price;
  constructor(label, price) {
    this.#label = label;
    this.#price = price;
  }
  label() {
    return this.#label;
  }
  price() {
    return this.#price;
  }
}

class WoodCollection extends Collection {
  #polish;
  constructor(polish) {
    super();
    this.#polish = polish;
  }
  makeChair() {
    return new PricedPiece("wood-chair", 900 + this.#polish);
  }
  makeTable() {
    return new PricedPiece("wood-table", 2500 + this.#polish);
  }
  makeSofa() {
    return new PricedPiece("wood-sofa", 7000 + this.#polish);
  }
}

class SteelCollection extends Collection {
  #percent;
  constructor(percent) {
    super();
    this.#percent = percent;
  }
  #piece(label, price) {
    return new PricedPiece(label, Math.floor((price * (100 - this.#percent)) / 100));
  }
  makeChair() {
    return this.#piece("steel-chair", 700);
  }
  makeTable() {
    return this.#piece("steel-table", 1800);
  }
  makeSofa() {
    return this.#piece("steel-sofa", 5200);
  }
}

class Seller {
  #collection;
  #kinds = [];
  #pieces = [];
  #closed = [];
  constructor(collection) {
    this.#collection = collection;
  }
  #make(collection, kind) {
    if (kind === "chair") return collection.makeChair();
    if (kind === "table") return collection.makeTable();
    if (kind === "sofa") return collection.makeSofa();
    return null;
  }
  want(kind) {
    const piece = this.#make(this.#collection, kind);
    if (piece === null) return false;
    this.#kinds.push(kind);
    this.#pieces.push(piece);
    return true;
  }
  changeTo(collection) {
    const fresh = [];
    for (const kind of this.#kinds) {
      const piece = this.#make(collection, kind);
      if (piece === null) return false;
      fresh.push(piece);
    }
    this.#collection = collection;
    this.#pieces = fresh;
    return true;
  }
  order() {
    return this.#pieces.map((piece) => piece.label());
  }
  total() {
    return this.#pieces.reduce((sum, piece) => sum + piece.price(), 0);
  }
  close() {
    const total = this.total();
    if (this.#pieces.length > 0) this.#closed.push(this.order());
    this.#kinds = [];
    this.#pieces = [];
    return total;
  }
  closed(k) {
    return k <= this.#closed.length ? [...this.#closed[k - 1]] : [];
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
