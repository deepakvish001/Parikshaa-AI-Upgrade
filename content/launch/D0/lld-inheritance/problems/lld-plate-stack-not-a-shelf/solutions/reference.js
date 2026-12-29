class Shelf {
  #plates = [];
  add(plate) {
    this.#plates.push(plate);
  }
  insertAt(index, plate) {
    this.#plates.splice(index, 0, plate);
  }
  removeAt(index) {
    return this.#plates.splice(index, 1)[0];
  }
  get(index) {
    return this.#plates[index];
  }
  size() {
    return this.#plates.length;
  }
}

class PlateStack {
  #shelf = new Shelf();
  #limit;
  #pushed = 0;
  constructor(limit) {
    this.#limit = limit;
  }
  push(plate) {
    if (this.room() === 0) return false;
    this.#shelf.add(plate);
    this.#pushed += 1;
    return true;
  }
  pushAll(plates) {
    if (plates.length > this.room()) return false;
    for (const plate of plates) this.push(plate);
    return true;
  }
  pop() {
    return this.size() === 0 ? 0 : this.#shelf.removeAt(this.size() - 1);
  }
  top() {
    return this.size() === 0 ? 0 : this.#shelf.get(this.size() - 1);
  }
  size() {
    return this.#shelf.size();
  }
  room() {
    return this.#limit - this.size();
  }
  pushed() {
    return this.#pushed;
  }
  fromTop() {
    const all = [];
    for (let i = this.size() - 1; i >= 0; i--) all.push(this.#shelf.get(i));
    return all;
  }
  moveTo(other, count) {
    if (count > this.size() || count > other.room()) return false;
    for (let i = 0; i < count; i++) other.push(this.pop());
    return true;
  }
}

// ---- The program around your classes. ----
function sneak(thing, plate) {
  if (!(thing instanceof Shelf)) return thing instanceof Array ? "got in" : "closed";
  thing.insertAt(0, plate);
  return "got in";
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const piles = new Map();
const out = [];
const yes = (done) => out.push(done ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [word, name, ...rest] = row.trim().split(" ");
  const pile = piles.get(name);
  if (word === "new") piles.set(name, new PlateStack(Number(rest[0])));
  else if (word === "push") yes(pile.push(Number(rest[0])));
  else if (word === "many") yes(pile.pushAll(rest.slice(1).map(Number)));
  else if (word === "move") yes(pile.moveTo(piles.get(rest[0]), Number(rest[1])));
  else if (word === "show") {
    const got = pile.fromTop();
    out.push(got.join(" ") || "-");
    got.length = 0;
  } else if (word === "sneak") out.push(sneak(pile, Number(rest[0])));
  else out.push(pile[word]());
}
console.log(out.join("\n"));
