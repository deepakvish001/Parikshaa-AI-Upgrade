class Snapshot {
  title() {
    throw new Error("write title in your class");
  }
}

class Sealed extends Snapshot {
  #title;
  constructor(title) {
    super();
    this.#title = title;
  }
  title() {
    return this.#title;
  }
}

class Pad {
  #shapes = [];
  #inside = new WeakMap(); // snapshot -> its shapes, only for this pad
  static #copy(shapes) {
    return shapes.map((s) => ({ ...s }));
  }
  draw(shape, color) {
    this.#shapes.push({ shape, color });
  }
  recolor(place, color) {
    if (place > this.#shapes.length) return false;
    this.#shapes[place - 1].color = color;
    return true;
  }
  picture() {
    return this.#shapes.map((s) => `${s.shape}:${s.color}`);
  }
  save(title) {
    const snapshot = new Sealed(title);
    this.#inside.set(snapshot, Pad.#copy(this.#shapes));
    return snapshot;
  }
  restore(snapshot) {
    if (!this.#inside.has(snapshot)) return false;
    this.#shapes = Pad.#copy(this.#inside.get(snapshot));
    return true;
  }
}

// ---- The program around your classes. ----
class Blank extends Snapshot {
  title() {
    return "blank";
  }
}

const give = (pad, s) => (s ? s.title() + (pad.restore(s) ? " yes" : " no") : "none");
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const pads = [new Pad(), new Pad()];
const kept = new Map();
let pad = pads[0];
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "pad") pad = pads[a - 1];
  else if (name === "draw") pad.draw(a, b);
  else if (name === "recolor") out.push(pad.recolor(Number(a), b) ? "yes" : "no");
  else if (name === "show") out.push(pad.picture().join(" ") || "-");
  else if (name === "save") kept.set(a, pad.save(a));
  else if (name === "restore") out.push(give(pad, kept.get(a)));
  else out.push(give(pad, new Blank()));
}
console.log(out.join("\n"));
