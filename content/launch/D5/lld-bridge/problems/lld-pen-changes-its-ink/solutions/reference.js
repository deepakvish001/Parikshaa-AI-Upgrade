class Ink {
  flow(wanted) {
    throw new Error("write flow in your class");
  }
  colour() {
    throw new Error("write colour in your class");
  }
}

class BottleInk extends Ink {
  #colour;
  #left;
  constructor(colour, amount) {
    super();
    this.#colour = colour;
    this.#left = amount;
  }
  flow(wanted) {
    const given = Math.min(wanted, this.#left);
    this.#left -= given;
    return given;
  }
  colour() {
    return this.#colour;
  }
}

class GelInk extends Ink {
  #colour;
  #left;
  constructor(colour, amount) {
    super();
    this.#colour = colour;
    this.#left = amount;
  }
  flow(wanted) {
    if (this.#left < wanted) return 0;
    this.#left -= wanted;
    return wanted;
  }
  colour() {
    return this.#colour;
  }
}

class Pen {
  #ink;
  #page = [];
  #used = 0;
  constructor(ink) {
    this.#ink = ink;
  }
  write(word) {
    const given = this.#ink.flow(word.length);
    if (given > 0) {
      this.#page.push(`${this.#ink.colour()}:${word.slice(0, given)}`);
      this.#used += given;
    }
    return given;
  }
  change(ink) {
    const old = this.#ink;
    this.#ink = ink;
    return old;
  }
  page() {
    return [...this.#page];
  }
  used() {
    return this.#used;
  }
}

// ---- The program around your classes. ----
class MagicInk extends Ink {
  flows = 0;
  flow(wanted) {
    this.flows += 1;
    return wanted;
  }
  colour() {
    return `magic${this.flows}`;
  }
}

const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const inks = new Map();
const pens = new Map();
for (const line of lines.slice(1)) {
  const [name, key, a, b] = line.trim().split(" ");
  if (name === "bottle") inks.set(key, new BottleInk(a, Number(b)));
  else if (name === "gel") inks.set(key, new GelInk(a, Number(b)));
  else if (name === "magic") inks.set(key, new MagicInk());
  else if (name === "pen") pens.set(key, new Pen(inks.get(a)));
  else if (name === "write") out.push(pens.get(key).write(a));
  else if (name === "change") {
    const old = pens.get(key).change(inks.get(a));
    const found = [...inks].find(([, ink]) => ink === old);
    out.push(found ? found[0] : "lost");
  } else if (name === "page") {
    const page = pens.get(key).page();
    out.push(page.join(" ") || "-");
    page.push("blot");
  } else out.push(pens.get(key).used());
}
console.log(out.join("\n"));
