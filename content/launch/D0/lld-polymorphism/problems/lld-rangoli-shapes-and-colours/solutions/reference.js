class Shape {
  contains(x, y) {
    throw new Error("write contains in your class");
  }
}

class Circle extends Shape {
  #cx;
  #cy;
  #r;
  constructor(cx, cy, r) {
    super();
    this.#cx = cx;
    this.#cy = cy;
    this.#r = r;
  }
  contains(x, y) {
    return (x - this.#cx) ** 2 + (y - this.#cy) ** 2 <= this.#r ** 2;
  }
}

class Rect extends Shape {
  #x1;
  #y1;
  #x2;
  #y2;
  constructor(x1, y1, x2, y2) {
    super();
    this.#x1 = x1;
    this.#y1 = y1;
    this.#x2 = x2;
    this.#y2 = y2;
  }
  contains(x, y) {
    return this.#x1 <= x && x <= this.#x2 && this.#y1 <= y && y <= this.#y2;
  }
}

class Cut extends Shape {
  #outer;
  #inner;
  constructor(outer, inner) {
    super();
    this.#outer = outer;
    this.#inner = inner;
  }
  contains(x, y) {
    return this.#outer.contains(x, y) && !this.#inner.contains(x, y);
  }
}

class Rangoli {
  #layers = [];
  add(colour, shape) {
    this.#layers.push({ colour, shape });
  }
  colourAt(x, y) {
    for (let i = this.#layers.length - 1; i >= 0; i--) {
      if (this.#layers[i].shape.contains(x, y)) return this.#layers[i].colour;
    }
    return "floor";
  }
  layersAt(x, y) {
    return this.#layers.filter((layer) => layer.shape.contains(x, y)).length;
  }
}

// ---- The program around your classes. ----
class Diamond extends Shape {
  constructor(cx, cy, r) {
    super();
    this.cx = cx;
    this.cy = cy;
    this.r = r;
  }
  contains(x, y) {
    return Math.abs(x - this.cx) + Math.abs(y - this.cy) <= this.r;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const rangoli = new Rangoli();
const shapes = [];
const kinds = { circle: Circle, rect: Rect, diamond: Diamond };
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "colour") out.push(rangoli.colourAt(Number(a[0]), Number(a[1])));
  else if (name === "layers") out.push(rangoli.layersAt(Number(a[0]), Number(a[1])));
  else {
    const n = a.slice(1).map(Number);
    const shape = name === "cut" ? new Cut(shapes[n[0] - 1], shapes[n[1] - 1]) : new kinds[name](...n);
    shapes.push(shape);
    rangoli.add(a[0], shape);
  }
}
console.log(out.join("\n"));
