const FIELDS = ["plates", "spoons", "cups", "bowls"];

class Kit {
  #counts;
  constructor(plates, spoons, cups, bowls) {
    this.#counts = { plates, spoons, cups, bowls };
  }

  get(field) {
    return this.#counts[field];
  }

  set(field, n) {
    this.#counts[field] = n;
  }

  total() {
    return FIELDS.reduce((sum, field) => sum + this.#counts[field], 0);
  }

  copy() {
    return new Kit(...FIELDS.map((field) => this.#counts[field]));
  }
}

class Rule {
  accepts(kit) {
    throw new Error("write accepts in your class");
  }

  lift(kit) {
    throw new Error("write lift in your class");
  }
}

class AtLeast extends Rule {
  constructor(field, n) {
    super(); // TODO
  }

  accepts(kit) {
    return false;
  }

  lift(kit) {}
}

class AtMost extends Rule {
  constructor(field, n) {
    super();
  }

  accepts(kit) {
    return false;
  }

  lift(kit) {}
}

class Every extends Rule {
  constructor(rules) {
    super();
  }

  accepts(kit) {
    return false;
  }

  lift(kit) {}
}

class When extends Rule {
  constructor(field, n, rule) {
    super();
  }

  accepts(kit) {
    return false;
  }

  lift(kit) {}
}

class KitDesk {
  constructor(rule) {}
  check(kit) {
    return false;
  }

  filter(kits) {
    return [];
  }

  build() {
    return null;
  }
}

// ---- The program around your classes. ----
class NoFewer extends Rule {
  constructor(a, b) {
    super();
    Object.assign(this, { a, b });
  }

  accepts(kit) {
    return kit.get(this.a) >= kit.get(this.b);
  }

  lift(kit) {
    kit.set(this.a, Math.max(kit.get(this.a), kit.get(this.b)));
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const rules = new Map();
const desks = new Map();
const shelf = new Map();
for (const row of rows.slice(1)) {
  const [word, name, ...a] = row.trim().split(" ");
  let made = null;
  if (word === "atleast") made = new AtLeast(a[0], +a[1]);
  else if (word === "atmost") made = new AtMost(a[0], +a[1]);
  else if (word === "every") made = new Every(a.slice(1).map((r) => rules.get(r)));
  else if (word === "when") made = new When(a[0], +a[1], rules.get(a[2]));
  else if (word === "nofewer") made = new NoFewer(a[0], a[1]);
  else if (word === "kit") shelf.set(name, new Kit(...a.map(Number)));
  else if (word === "check") out.push(desks.get(name).check(shelf.get(a[0])) ? "yes" : "no");
  else if (word === "filter") {
    const got = desks.get(name).filter([...shelf.values()]);
    const names = got.flatMap((kit) => [...shelf.keys()].filter((key) => shelf.get(key) === kit));
    out.push(names.join(" ") || "-");
  } else {
    const kit = word === "build" ? desks.get(name).build() : shelf.get(a[0]).copy();
    if (word === "lift") rules.get(name).lift(kit);
    out.push(kit ? FIELDS.map((field) => kit.get(field)).join(" ") : "none");
    if (kit) kit.set("plates", kit.get("plates") + 1);
  }

  if (made) {
    rules.set(name, made);
    desks.set(name, new KitDesk(made));
  }
}

console.log(out.join("\n"));
