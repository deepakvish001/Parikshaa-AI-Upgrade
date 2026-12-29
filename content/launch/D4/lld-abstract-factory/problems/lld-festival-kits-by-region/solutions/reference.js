// JavaScript has no interfaces. These are the promises that a class keeps:
// Lamp: name(), price()        Sweet: add(pieces), box(), price()
// Card: text()
class KitFactory {
  makeLamp() {
    throw new Error("write makeLamp in your class");
  }
  makeSweet(pieces) {
    throw new Error("write makeSweet in your class");
  }
  makeCard(name) {
    throw new Error("write makeCard in your class");
  }
}

class SimpleLamp {
  #name;
  #price;
  constructor(name, price) {
    this.#name = name;
    this.#price = price;
  }
  name() {
    return this.#name;
  }
  price() {
    return this.#price;
  }
}

class Greeting {
  #text;
  constructor(words, name) {
    this.#text = `${words}-${name}`;
  }
  text() {
    return this.#text;
  }
}

class Laddu {
  #pieces;
  constructor(pieces) {
    this.#pieces = pieces;
  }
  add(pieces) {
    this.#pieces += pieces;
  }
  box() {
    return `laddu-${this.#pieces}`;
  }
  price() {
    return 12 * (this.#pieces - Math.floor(this.#pieces / 10));
  }
}

class MysorePak {
  #pieces;
  constructor(pieces) {
    this.#pieces = pieces;
  }
  add(pieces) {
    this.#pieces += pieces;
  }
  box() {
    return `mysore-pak-${this.#pieces}`;
  }
  price() {
    return 50 * Math.ceil(this.#pieces / 4);
  }
}

class NorthKits extends KitFactory {
  makeLamp() {
    return new SimpleLamp("diya", 30);
  }
  makeSweet(pieces) {
    return new Laddu(pieces);
  }
  makeCard(name) {
    return new Greeting("shubh-diwali", name);
  }
}

class SouthKits extends KitFactory {
  makeLamp() {
    return new SimpleLamp("vilakku", 80);
  }
  makeSweet(pieces) {
    return new MysorePak(pieces);
  }
  makeCard(name) {
    return new Greeting("iniya-deepavali", name);
  }
}

class KitShop {
  #factories = new Map();
  #kits = [];
  addRegion(region, factory) {
    this.#factories.set(region, factory);
  }
  pack(region, name, pieces) {
    const factory = this.#factories.get(region);
    if (!factory) return 0;
    this.#kits.push({ lamp: factory.makeLamp(), sweet: factory.makeSweet(pieces), card: factory.makeCard(name) });
    return this.#kits.length;
  }
  addSweets(number, pieces) {
    const kit = this.#kits[number - 1];
    if (!kit) return false;
    kit.sweet.add(pieces);
    return true;
  }
  price(number) {
    const kit = this.#kits[number - 1];
    return kit ? kit.lamp.price() + kit.sweet.price() : -1;
  }
  open(number) {
    const kit = this.#kits[number - 1];
    return kit ? [kit.lamp.name(), kit.sweet.box(), kit.card.text()] : [];
  }
}

// ---- The program around your classes. ----
class OwnPart {
  constructor(words, rate, pieces) {
    this.words = words;
    this.rate = rate;
    this.pieces = pieces;
  }
  add(pieces) {
    this.pieces += pieces;
  }
  price() {
    return this.rate * this.pieces;
  }
  box() {
    return `${this.words}-${this.pieces}`;
  }
  name() {
    return this.words;
  }
  text() {
    return this.words;
  }
}

class OwnKits extends KitFactory {
  constructor(region, rate) {
    super();
    this.region = region;
    this.rate = rate;
  }
  makeLamp() {
    return new OwnPart(`${this.region}-lamp`, 25, 1);
  }
  makeSweet(pieces) {
    return new OwnPart(`${this.region}-sweet`, this.rate, pieces);
  }
  makeCard(name) {
    return new OwnPart(`${this.region}-${name}`, 0, 0);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const shop = new KitShop();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "north") shop.addRegion(a[0], new NorthKits());
  else if (name === "south") shop.addRegion(a[0], new SouthKits());
  else if (name === "own") shop.addRegion(a[0], new OwnKits(a[0], Number(a[1])));
  else if (name === "pack") out.push(shop.pack(a[0], a[1], Number(a[2])));
  else if (name === "more") out.push(shop.addSweets(Number(a[0]), Number(a[1])) ? "yes" : "no");
  else if (name === "price") out.push(shop.price(Number(a[0])));
  else out.push(shop.open(Number(a[0])).join(" ") || "-");
}
console.log(out.join("\n"));
