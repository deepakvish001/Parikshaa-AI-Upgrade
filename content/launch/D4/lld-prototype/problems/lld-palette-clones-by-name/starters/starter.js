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
  constructor(label, width) {
    super(); // TODO
  }

  clone() {
    return null;
  }

  resize(width) {}
  show() {
    return "";
  }
}

class Slider extends Widget {
  constructor(low, high, width) {
    super(); // TODO
  }

  clone() {
    return null;
  }

  resize(width) {}
  show() {
    return "";
  }
}

class Palette {
  save(name, widget) {} // TODO
  create(name) {
    return null;
  }

  remove(name) {
    return false;
  }

  names() {
    return [];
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
