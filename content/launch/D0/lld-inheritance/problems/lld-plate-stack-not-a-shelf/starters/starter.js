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
  constructor(limit) {} // TODO
  push(plate) {
    return false;
  }

  pushAll(plates) {
    return false;
  }

  pop() {
    return 0;
  }

  top() {
    return 0;
  }

  size() {
    return 0;
  }

  room() {
    return 0;
  }

  pushed() {
    return 0;
  }

  fromTop() {
    return [];
  }

  moveTo(other, count) {
    return false;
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
