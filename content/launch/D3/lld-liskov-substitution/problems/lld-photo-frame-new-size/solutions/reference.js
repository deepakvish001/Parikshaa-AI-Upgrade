class Frame {
  width() {
    throw new Error("write width in your class");
  }
  height() {
    throw new Error("write height in your class");
  }
  price() {
    throw new Error("write price in your class");
  }
  withWidth(w) {
    throw new Error("write withWidth in your class");
  }
  withHeight(h) {
    throw new Error("write withHeight in your class");
  }
}

class PhotoFrame extends Frame {
  #width;
  #height;
  constructor(width, height) {
    super();
    this.#width = width;
    this.#height = height;
  }
  width() {
    return this.#width;
  }
  height() {
    return this.#height;
  }
  price() {
    return 6 * (this.#width + this.#height) + 20;
  }
  withWidth(w) {
    return new PhotoFrame(w, this.#height);
  }
  withHeight(h) {
    return new PhotoFrame(this.#width, h);
  }
}

class SquareFrame extends Frame {
  #side;
  constructor(side) {
    super();
    this.#side = side;
  }
  width() {
    return this.#side;
  }
  height() {
    return this.#side;
  }
  price() {
    return 12 * this.#side;
  }
  withWidth(w) {
    return w === this.#side ? this : new PhotoFrame(w, this.#side);
  }
  withHeight(h) {
    return h === this.#side ? this : new PhotoFrame(this.#side, h);
  }
}

// ---- The program around your classes. ----
function fit(frame, w, h) {
  const fitted = frame.withWidth(w).withHeight(h);
  return fitted.width() === w && fitted.height() === h ? fitted.price() : "broken";
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const frames = new Map();
for (const row of rows.slice(1)) {
  const [what, name, a, b] = row.trim().split(" ");
  if (what === "photo") frames.set(name, new PhotoFrame(Number(a), Number(b)));
  else if (what === "square") frames.set(name, new SquareFrame(Number(a)));
  else if (what === "wide") frames.set(name, frames.get(a).withWidth(Number(b)));
  else if (what === "high") frames.set(name, frames.get(a).withHeight(Number(b)));
  else if (what === "show") {
    const f = frames.get(name);
    out.push(`${f.width()} ${f.height()} ${f.price()}`);
  } else out.push(fit(frames.get(name), Number(a), Number(b)));
}
console.log(out.join("\n"));
