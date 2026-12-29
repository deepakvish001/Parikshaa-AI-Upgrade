// A part has describe(). A maker is a function: maker(container) returns a new part.
class Container {
  #makers = new Map();
  put(name, maker) {
    const isNew = !this.#makers.has(name);
    this.#makers.set(name, maker);
    return isNew;
  }
  get(name) {
    const maker = this.#makers.get(name);
    if (!maker) throw new Error(`unknown ${name}`);
    return maker(this);
  }
  has(name) {
    return this.#makers.has(name);
  }
  names() {
    return [...this.#makers.keys()].sort();
  }
}

// ---- The program around your classes. ----
let made = 0;
const show = (part) => (part ? part.describe() : "nothing");

class Thing {
  constructor(name, needs) {
    this.text = `${name}#${++made}` + (needs.length ? `(${needs.map(show).join(",")})` : "");
  }
  describe() {
    return this.text;
  }
}

const makerOf = (name, needs) => (container) => new Thing(name, needs.map((x) => container.get(x)));
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const boxes = { left: new Container(), right: new Container() };
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "put") out.push(boxes[a[0]].put(a[1], makerOf(a[1], a.slice(3))) ? "new" : "replaced");
  else if (name === "both") {
    const maker = makerOf(a[0], a.slice(2));
    for (const box of [boxes.left, boxes.right]) out.push(box.put(a[0], maker) ? "new" : "replaced");
  } else if (name === "get") {
    try {
      out.push(show(boxes[a[0]].get(a[1])));
    } catch (e) {
      out.push(e.message);
    }
  } else if (name === "has") out.push(boxes[a[0]].has(a[1]) ? "yes" : "no");
  else {
    const names = boxes[a[0]].names();
    out.push(names.join(" ") || "-");
    names.length = 0;
  }
}
console.log(out.join("\n"));
