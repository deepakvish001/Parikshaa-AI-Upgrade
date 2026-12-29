class Part {
  label() {
    throw new Error("write label in your class");
  }

  close() {
    throw new Error("write close in your class");
  }
}

class Maker {
  make(parts) {
    throw new Error("write make in your class");
  }
}

class Wiring {
  #recipes = [];
  #made = new Map();
  add(name, needs, maker) {
    this.#recipes.push({ name, needs, maker });
    return true;
  }

  get(name) {
    // TODO: this trusts the order in which the parts were added
    for (const recipe of this.#recipes) {
      if (!this.#made.has(recipe.name)) {
        const parts = recipe.needs.filter((n) => this.#made.has(n)).map((n) => this.#made.get(n));
        this.#made.set(recipe.name, recipe.maker.make(parts));
      }
      if (recipe.name === name) return this.#made.get(name);
    }

    throw new Error("missing " + name);
  }

  closeAll() {
    for (const part of this.#made.values()) part.close();
    this.#made.clear();
  }
}

// ---- The program around your class. ----
const out = [];
let total = 0;

class NotingPart extends Part {
  constructor(text) {
    super();
    this.text = text;
  }

  label() {
    return this.text;
  }

  close() {
    out.push(`closed ${this.text}`);
  }
}

class NotingMaker extends Maker {
  constructor(name) {
    super();
    this.name = name;
  }

  make(parts) {
    const part = new NotingPart(`${this.name}#${++total}`);
    out.push(`made ${part.label()} with ${parts.map((p) => p.label()).join(" ") || "-"}`);
    return part;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const wirings = new Map([["main", new Wiring()]]);
const lists = new Map();
let wiring = wirings.get("main");
for (const row of rows.slice(1)) {
  const [command, name, ...rest] = row.trim().split(" ");
  if (command === "in") {
    if (!wirings.has(name)) wirings.set(name, new Wiring());
    wiring = wirings.get(name);
  } else if (command === "add") {
    lists.set(name, rest.slice(1));
    out.push(wiring.add(name, lists.get(name), new NotingMaker(name)) ? "yes" : "no");
  } else if (command === "scribble") lists.get(name).push(rest[0]);
  else if (command === "close") wiring.closeAll();
  else {
    try {
      const label = wiring.get(name).label();
      out.push("got " + label);
    } catch (trouble) {
      out.push("refused " + trouble.message);
    }
  }
}

console.log(out.join("\n"));
