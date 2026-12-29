class Ink {
  flow(wanted) {
    throw new Error("write flow in your class");
  }

  colour() {
    throw new Error("write colour in your class");
  }
}

class BottleInk extends Ink {
  constructor(colour, amount) {
    super(); // TODO
  }

  flow(wanted) {
    return 0;
  }

  colour() {
    return "";
  }
}

class GelInk extends Ink {
  constructor(colour, amount) {
    super();
  }

  flow(wanted) {
    return 0;
  }

  colour() {
    return "";
  }
}

class Pen {
  constructor(ink) {}
  write(word) {
    return 0;
  }

  change(ink) {
    return ink;
  }

  page() {
    return [];
  }

  used() {
    return 0;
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
