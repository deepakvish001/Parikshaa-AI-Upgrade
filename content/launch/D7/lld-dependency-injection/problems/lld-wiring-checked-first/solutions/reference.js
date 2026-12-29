// A part has describe(). A maker is a function: maker(list of parts) returns a new part.
class Container {
  #rules = new Map();
  #singles = new Map();
  #started = false;
  put(name, lifetime, needs, maker) {
    if (this.#started || this.#rules.has(name)) return false;
    this.#rules.set(name, { lifetime, needs: [...needs], maker });
    return true;
  }
  check() {
    const names = [...this.#rules.keys()].sort();
    const found = [];
    for (const name of names) {
      for (const need of this.#rules.get(name).needs) {
        if (!this.#rules.has(need)) found.push(`missing:${name}:${need}`);
      }
    }
    const reach = new Map(names.map((name) => [name, this.#reach(name, false)]));
    for (const name of names) {
      const circle = names.filter((other) => reach.get(name).has(other) && reach.get(other).has(name));
      if (circle[0] === name) found.push(`circle:${circle.join("+")}`);
    }
    for (const name of names) {
      if (this.#rules.get(name).lifetime !== "single") continue;
      for (const held of [...this.#reach(name, true)].sort()) {
        if (this.#rules.get(held).lifetime === "request") found.push(`captive:${name}:${held}`);
      }
    }
    return found;
  }
  #reach(start, onlyFresh) {
    const seen = new Set();
    const todo = [...this.#rules.get(start).needs];
    while (todo.length) {
      const name = todo.pop();
      const rule = this.#rules.get(name);
      if (!rule || seen.has(name)) continue;
      seen.add(name);
      if (!onlyFresh || rule.lifetime === "fresh") todo.push(...rule.needs);
    }
    return seen;
  }
  start() {
    if (this.#started) return true;
    if (this.check().length) return false;
    this.#started = true;
    for (const name of [...this.#rules.keys()].sort()) {
      if (this.#rules.get(name).lifetime === "single") this.#part(name, new Map());
    }
    return true;
  }
  serve(name) {
    return this.#started && this.#rules.has(name) ? this.#part(name, new Map()) : null;
  }
  #part(name, request) {
    const { lifetime, needs, maker } = this.#rules.get(name);
    const kept = { single: this.#singles, request, fresh: new Map() }[lifetime];
    if (!kept.has(name)) {
      const part = maker(needs.map((x) => this.#part(x, request)));
      kept.set(name, part);
    }
    return kept.get(name);
  }
}

// ---- The program around your classes. ----
let made = 0;

class Thing {
  constructor(name, needs) {
    this.text = `${name}#${++made}` + (needs.length ? `(${needs.map((x) => x.describe()).join(",")})` : "");
  }
  describe() {
    return this.text;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const needs = [];
let box = new Container();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "new") box = new Container();
  else if (name === "put") {
    needs.push(...a.slice(3));
    out.push(box.put(a[0], a[1], needs, (parts) => new Thing(a[0], parts)) ? "yes" : "no");
    needs.length = 0;
  } else if (name === "check") out.push(box.check().join(" ") || "-");
  else if (name === "start") out.push(box.start() ? "yes" : "no");
  else {
    const part = box.serve(a[0]);
    out.push(part ? part.describe() : "nothing");
  }
}
console.log(out.join("\n"));
