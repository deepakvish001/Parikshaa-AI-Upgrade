class Painter {
  row(gap, length) {
    throw new Error("write row in your class");
  }
}

class Shape {
  draw() {
    throw new Error("write draw in your class");
  }
  grow(factor) {
    throw new Error("write grow in your class");
  }
  cells() {
    throw new Error("write cells in your class");
  }
}

const LIMIT = 20;

class TextPainter extends Painter {
  #mark;
  constructor(mark) {
    super();
    this.#mark = mark;
  }
  row(gap, length) {
    return ".".repeat(gap) + this.#mark.repeat(length);
  }
}

class CodePainter extends Painter {
  row(gap, length) {
    return gap > 0 ? `${gap}.${length}x` : `${length}x`;
  }
}

class Box extends Shape {
  #painter;
  #width;
  #height;
  constructor(painter, width, height) {
    super();
    this.#painter = painter;
    this.#width = width;
    this.#height = height;
  }
  draw() {
    const rows = [];
    for (let i = 0; i < this.#height; i++) rows.push(this.#painter.row(0, this.#width));
    return rows;
  }
  grow(factor) {
    if (Math.max(this.#width, this.#height) * factor > LIMIT) return false;
    this.#width *= factor;
    this.#height *= factor;
    return true;
  }
  cells() {
    return this.#width * this.#height;
  }
}

class Stairs extends Shape {
  #painter;
  #steps;
  constructor(painter, steps) {
    super();
    this.#painter = painter;
    this.#steps = steps;
  }
  draw() {
    const rows = [];
    for (let i = 1; i <= this.#steps; i++) rows.push(this.#painter.row(this.#steps - i, i));
    return rows;
  }
  grow(factor) {
    if (this.#steps * factor > LIMIT) return false;
    this.#steps *= factor;
    return true;
  }
  cells() {
    return (this.#steps * (this.#steps + 1)) / 2;
  }
}

// ---- The program around your classes. ----
class StitchPainter extends Painter {
  made = 0;
  row(gap, length) {
    this.made += 1;
    return `${this.made}:${gap}+${length}`;
  }
}

class Comb extends Shape {
  constructor(painter, teeth) {
    super();
    this.painter = painter;
    this.teeth = teeth;
  }
  draw() {
    const rows = [];
    for (let i = 0; i < this.teeth; i++) rows.push(this.painter.row(0, i % 2 ? 1 : this.teeth));
    return rows;
  }
  grow(factor) {
    return false;
  }
  cells() {
    return Math.floor((this.teeth + 1) / 2) * this.teeth + Math.floor(this.teeth / 2);
  }
}

const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const painters = new Map();
const shapes = new Map();
for (const line of lines.slice(1)) {
  const [name, key, a, b, c] = line.trim().split(" ");
  if (name === "text") painters.set(key, new TextPainter(a));
  else if (name === "code") painters.set(key, new CodePainter());
  else if (name === "stitch") painters.set(key, new StitchPainter());
  else if (name === "box") shapes.set(key, new Box(painters.get(a), Number(b), Number(c)));
  else if (name === "stairs") shapes.set(key, new Stairs(painters.get(a), Number(b)));
  else if (name === "comb") shapes.set(key, new Comb(painters.get(a), Number(b)));
  else if (name === "draw") out.push(...shapes.get(key).draw());
  else if (name === "grow") out.push(shapes.get(key).grow(Number(a)) ? "yes" : "no");
  else out.push(shapes.get(key).cells());
}
console.log(out.join("\n"));
