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
  added(key) {} // TODO
  used(key) {}
  removed(key) {}
  choose() {
    return "";
  }
}

class LeastRecent extends EvictionRule {
  added(key) {}
  used(key) {}
  removed(key) {}
  choose() {
    return "";
  }
}

class LeastUsed extends EvictionRule {
  added(key) {}
  used(key) {}
  removed(key) {}
  choose() {
    return "";
  }
}

class Cache {
  constructor(capacity, rule) {}
  get(key) {
    return "";
  }

  put(key, value) {
    return "";
  }

  remove(key) {
    return false;
  }

  keys() {
    return [];
  }

  resize(capacity) {
    return [];
  }

  setRule(rule) {}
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
