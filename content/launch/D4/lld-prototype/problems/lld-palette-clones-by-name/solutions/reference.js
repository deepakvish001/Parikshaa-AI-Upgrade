class Widget {
  clone() {
    throw new Error("write clone in your class");
  }
  resize(width) {
    throw new Error("write resize in your class");
  }
  show() {
    throw new Error("write show in your class");
  }
}

class Button extends Widget {
  #label;
  #width;
  constructor(label, width) {
    super();
    this.#label = label;
    this.#width = width;
  }
  clone() {
    return new Button(this.#label, this.#width);
  }
  resize(width) {
    this.#width = width;
  }
  show() {
    return `button:${this.#label}:${this.#width}`;
  }
}

class Slider extends Widget {
  #low;
  #high;
  #width;
  constructor(low, high, width) {
    super();
    this.#low = low;
    this.#high = high;
    this.resize(width);
  }
  clone() {
    return new Slider(this.#low, this.#high, this.#width);
  }
  resize(width) {
    this.#width = Math.max(20, width);
  }
  show() {
    return `slider:${this.#low}-${this.#high}:${this.#width}`;
  }
}

class Palette {
  #saved = new Map();
  save(name, widget) {
    this.#saved.set(name, widget.clone());
  }
  create(name) {
    return this.#saved.get(name)?.clone() ?? null;
  }
  remove(name) {
    return this.#saved.delete(name);
  }
  names() {
    return [...this.#saved.keys()].sort();
  }
}

// ---- The program around your classes. ----
class Stamp extends Widget {
  constructor(text, width, times = 0) {
    super();
    this.text = text;
    this.width = width;
    this.times = times;
  }
  clone() {
    return new Stamp(this.text, this.width, this.times);
  }
  resize(width) {
    this.width = width;
    this.times++;
  }
  show() {
    return `stamp:${this.text}:${this.width}:${this.times}`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const palettes = [null, new Palette(), new Palette()];
const screen = [];
for (const row of rows.slice(1)) {
  const [command, a, b, c] = row.trim().split(" ");
  if (command === "button") screen.push(new Button(a, Number(b)));
  else if (command === "slider") screen.push(new Slider(Number(a), Number(b), Number(c)));
  else if (command === "stamp") screen.push(new Stamp(a, Number(b)));
  else if (command === "create") {
    const widget = palettes[a].create(b);
    if (widget) screen.push(widget);
    out.push(widget ? widget.show() : "none");
  } else if (command === "remove") out.push(palettes[a].remove(b) ? "yes" : "no");
  else if (command === "names") out.push(palettes[a].names().join(" ") || "-");
  else {
    const widget = screen[(command === "save" ? c : a) - 1];
    if (!widget) out.push("none");
    else if (command === "save") palettes[a].save(b, widget);
    else if (command === "resize") widget.resize(Number(b));
    else out.push(widget.show());
  }
}
console.log(out.join("\n"));
