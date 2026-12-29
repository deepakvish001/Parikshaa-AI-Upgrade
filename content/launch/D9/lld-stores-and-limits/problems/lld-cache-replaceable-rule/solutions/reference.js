class EvictionRule {
  added(key) {
    throw new Error("write added in your class");
  }
  used(key) {
    throw new Error("write used in your class");
  }
  removed(key) {
    throw new Error("write removed in your class");
  }
  choose() {
    throw new Error("write choose in your class");
  }
}

class OldestFirst extends EvictionRule {
  #row = new Set(); // a Set keeps the order in which keys came
  added(key) {
    this.#row.add(key);
  }
  used(key) {}
  removed(key) {
    this.#row.delete(key);
  }
  choose() {
    return this.#row.values().next().value;
  }
}

class LeastRecent extends EvictionRule {
  #row = new Set();
  added(key) {
    this.#row.add(key);
  }
  used(key) {
    this.#row.delete(key);
    this.#row.add(key);
  }
  removed(key) {
    this.#row.delete(key);
  }
  choose() {
    return this.#row.values().next().value;
  }
}

class LeastUsed extends EvictionRule {
  #notes = new Map(); // key -> { uses, last }
  #moment = 0;
  added(key) {
    this.#notes.set(key, { uses: 1, last: ++this.#moment });
  }
  used(key) {
    const note = this.#notes.get(key);
    note.uses++;
    note.last = ++this.#moment;
  }
  removed(key) {
    this.#notes.delete(key);
  }
  choose() {
    let best = null;
    for (const [key, { uses, last }] of this.#notes) {
      if (!best || uses < best.uses || (uses === best.uses && last < best.last)) best = { key, uses, last };
    }
    return best.key;
  }
}

class Cache {
  #capacity;
  #rule;
  #values = new Map();
  constructor(capacity, rule) {
    this.#capacity = capacity;
    this.#rule = rule;
  }
  get(key) {
    if (!this.#values.has(key)) return "";
    this.#rule.used(key);
    return this.#values.get(key);
  }
  put(key, value) {
    if (this.#values.has(key)) {
      this.#values.set(key, value);
      this.#rule.used(key);
      return "";
    }
    const left = this.#values.size >= this.#capacity ? this.#evict() : "";
    this.#values.set(key, value);
    this.#rule.added(key);
    return left;
  }
  remove(key) {
    if (!this.#values.has(key)) return false;
    this.#drop(key);
    return true;
  }
  keys() {
    return [...this.#values.keys()];
  }
  resize(capacity) {
    this.#capacity = capacity;
    const left = [];
    while (this.#values.size > capacity) left.push(this.#evict());
    return left;
  }
  setRule(rule) {
    this.#rule = rule;
    for (const key of this.#values.keys()) rule.added(key);
  }
  #evict() {
    const key = this.#rule.choose();
    this.#drop(key);
    return key;
  }
  #drop(key) {
    this.#values.delete(key);
    this.#rule.removed(key);
  }
}

// ---- The program around your classes. ----
const calls = [];

class LongestName extends EvictionRule {
  known = new Set();
  added(key) {
    calls.push("+" + key);
    this.known.add(key);
  }
  used(key) {
    calls.push("*" + key);
  }
  removed(key) {
    calls.push("-" + key);
    this.known.delete(key);
  }
  choose() {
    calls.push("?");
    return [...this.known].sort().reduce((best, key) => (key.length > best.length ? key : best), "");
  }
}

const kinds = { oldest: OldestFirst, recent: LeastRecent, used: LeastUsed, longest: LongestName };
const caches = new Map();
const out = [];
const show = (words) => {
  out.push(words.join(" ") || "-");
  words.length = 0;
};
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
for (const row of rows.slice(1)) {
  const [what, name, x, y] = row.trim().split(" ");
  const cache = caches.get(name);
  if (what === "cache") caches.set(name, new Cache(Number(x), new kinds[y]()));
  else if (what === "rule") cache.setRule(new kinds[x]());
  else if (what === "put") out.push(cache.put(x, y) || "-");
  else if (what === "get") out.push(cache.get(x) || "none");
  else if (what === "remove") out.push(cache.remove(x) ? "yes" : "no");
  else if (what === "keys") show(cache.keys());
  else if (what === "resize") show(cache.resize(Number(x)));
  else show(calls);
}
console.log(out.join("\n"));
