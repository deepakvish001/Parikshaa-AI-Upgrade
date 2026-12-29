class Shape {
  label() {
    throw new Error("write label in your class");
  }

  area() {
    throw new Error("write area in your class");
  }
}

class Rectangle extends Shape {
  #width;
  #height;
  constructor(width, height) {
    super();
    this.#width = width;
    this.#height = height;
  }

  label() {
    return "rectangle";
  }

  area() {
    return this.#width * this.#height;
  }
}

class Square extends Shape {
  #side;
  constructor(side) {
    super();
    this.#side = side;
  }

  label() {
    return "square";
  }

  area() {
    return this.#side * this.#side;
  }
}

class Tool {
  makeShape(left, top, width, height) {
    throw new Error("write makeShape in your class");
  }

  drag(x1, y1, x2, y2) {
    return null; // TODO
  }
}

class RectangleTool extends Tool {
  makeShape(left, top, width, height) {
    return null;
  }
}

class SquareTool extends Tool {
  makeShape(left, top, width, height) {
    return null;
  }
}

class Canvas {
  use(tool) {}
  drag(x1, y1, x2, y2) {
    return false;
  }

  labels() {
    return [];
  }

  totalArea() {
    return 0;
  }
}

// ---- The program around your classes. ----
class Stamp extends Shape {
  constructor(text) {
    super();
    this.text = text;
  }

  label() {
    return this.text;
  }

  area() {
    return 1;
  }
}

class StampTool extends Tool {
  makeShape(left, top, width, height) {
    return new Stamp(`stamp-${left}-${top}-${width}x${height}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const tools = { rectangle: new RectangleTool(), square: new SquareTool(), stamp: new StampTool() };
let canvas = new Canvas();
const canvases = new Map([["main", canvas]]);
for (const row of rows.slice(1)) {
  const [name, ...rest] = row.trim().split(" ");
  if (name === "open") {
    if (!canvases.has(rest[0])) canvases.set(rest[0], new Canvas());
    canvas = canvases.get(rest[0]);
  } else if (name === "use") canvas.use(tools[rest[0]]);
  else if (name === "drag") out.push(canvas.drag(...rest.map(Number)) ? "yes" : "no");
  else if (name === "labels") out.push(canvas.labels().join(" ") || "-");
  else out.push(canvas.totalArea());
}

console.log(out.join("\n"));
