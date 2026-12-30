class TokenDesk {
  constructor(store, size, limit) {
    // In hand: the tokens after given, up to end.
    Object.assign(this, { store, size, limit, given: 0, end: 0 });
  }

  next() {
    while (this.given === this.end) {
      const old = this.store.read();
      if (old === this.limit) return null;
      const next = Math.min(old + this.size, this.limit);
      if (this.store.swap(old, next)) [this.given, this.end] = [old, next];
    }
    this.given += 1;
    return this.given;
  }
}

// ---- The program around your class. ----
const out = [];

class PowerCut extends Error {}

class Store {
  constructor(limit) {
    this.number = 0;
    this.limit = limit;
    this.plan("take", []);
  }

  /** What will happen in the next call of a desk. */
  plan(kind, more) {
    this.calls = 0;
    this.cut = kind === "cut" ? more[0] : "";
    this.races = kind === "race" ? more.map(Number) : [];
  }

  count() {
    this.calls += 1;
    if (this.calls <= 50) return;
    console.log([...out, "stopped: too many calls to the store"].join("\n"));
    process.exit(0);
  }

  read() {
    this.count();
    return this.number;
  }

  swap(old, next) {
    this.count();
    if (this.races.length > 0) this.number = Math.min(this.limit, this.number + this.races.shift());
    if (this.cut === "before") throw new PowerCut();
    if (this.number !== old) return false;
    this.number = next;
    if (this.cut === "after") throw new PowerCut();
    return true;
  }
}

function main() {
  const [, settings, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const [size, limit] = settings.split(" ").map(Number);
  const store = new Store(limit);
  const desks = new Map();
  for (const line of lines) {
    const [kind, name, ...more] = line.split(" ");
    if (kind === "crash") {
      desks.delete(name);
      continue;
    }
    if (!desks.has(name)) desks.set(name, new TokenDesk(store, size, limit));
    store.plan(kind, more);
    try {
      out.push(`${name} ${desks.get(name).next() ?? "none"}`);
    } catch (e) {
      if (!(e instanceof PowerCut)) throw e;
      desks.delete(name);
      out.push(`${name} down`);
    }
  }
  console.log([...out, `saved ${store.number}`].join("\n"));
}

main();
