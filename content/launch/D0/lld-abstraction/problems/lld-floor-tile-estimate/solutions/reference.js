class Tile {
  // The area of one tile in square centimetres.
  area() {
    throw new Error("write area in your class");
  }
}

class SquareTile extends Tile {
  #side;
  constructor(side) {
    super();
    this.#side = side;
  }
  area() {
    return this.#side * this.#side;
  }
}

class RectTile extends Tile {
  #length;
  #width;
  constructor(length, width) {
    super();
    this.#length = length;
    this.#width = width;
  }
  area() {
    return this.#length * this.#width;
  }
}

class Estimate {
  #area = 0;
  add(tile, count) {
    this.#area += tile.area() * count;
  }
  totalArea() {
    return this.#area;
  }
  cost(price) {
    return Math.floor((this.#area * price + 9999) / 10000);
  }
}

// ---- The program around your classes. ----
class CornerTile extends Tile {
  constructor(side, cut) {
    super();
    this.side = side;
    this.cut = cut;
  }
  area() {
    return this.side * this.side - this.cut * this.cut;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let estimate = new Estimate();
for (const row of rows.slice(1)) {
  const [name, ...rest] = row.trim().split(" ");
  const [a, b, c] = rest.map(Number);
  if (name === "new") estimate = new Estimate();
  else if (name === "square") estimate.add(new SquareTile(a), b);
  else if (name === "rect") estimate.add(new RectTile(a, b), c);
  else if (name === "corner") estimate.add(new CornerTile(a, b), c);
  else out.push(name === "area" ? estimate.totalArea() : estimate.cost(a));
}
console.log(out.join("\n"));
