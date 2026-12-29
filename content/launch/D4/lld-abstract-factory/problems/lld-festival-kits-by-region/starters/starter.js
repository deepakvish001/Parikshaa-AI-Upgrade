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

class NorthKits extends KitFactory {
  // TODO: also write the lamps, sweets and cards
  makeLamp() {
    return null;
  }

  makeSweet(pieces) {
    return null;
  }

  makeCard(name) {
    return null;
  }
}

class SouthKits extends KitFactory {
  makeLamp() {
    return null;
  }

  makeSweet(pieces) {
    return null;
  }

  makeCard(name) {
    return null;
  }
}

class KitShop {
  addRegion(region, factory) {}
  pack(region, name, pieces) {
    return 0;
  }

  addSweets(number, pieces) {
    return false;
  }

  price(number) {
    return 0;
  }

  open(number) {
    return [];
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
