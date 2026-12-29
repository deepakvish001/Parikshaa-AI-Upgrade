class Tile {
  // The area of one tile in square centimetres.
  area() {
    throw new Error("write area in your class");
  }
}

class SquareTile extends Tile {
  constructor(side) {
    super(); // TODO
  }

  area() {
    return 0;
  }
}

class RectTile extends Tile {
  constructor(length, width) {
    super();
  }

  area() {
    return 0;
  }
}

class Estimate {
  add(tile, count) {}
  totalArea() {
    return 0;
  }

  cost(price) {
    return 0;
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
