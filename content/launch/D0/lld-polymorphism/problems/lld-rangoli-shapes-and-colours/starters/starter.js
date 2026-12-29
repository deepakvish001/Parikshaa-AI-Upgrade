class Shape {
  contains(x, y) {
    throw new Error("write contains in your class");
  }
}

class Circle extends Shape {
  constructor(cx, cy, r) {
    super(); // TODO
  }

  contains(x, y) {
    return false;
  }
}

class Rect extends Shape {
  constructor(x1, y1, x2, y2) {
    super();
  }

  contains(x, y) {
    return false;
  }
}

class Cut extends Shape {
  constructor(outer, inner) {
    super();
  }

  contains(x, y) {
    return false;
  }
}

class Rangoli {
  add(colour, shape) {}
  colourAt(x, y) {
    return "";
  }

  layersAt(x, y) {
    return 0;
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
