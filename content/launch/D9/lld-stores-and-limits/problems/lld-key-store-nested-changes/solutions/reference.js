class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

class Store {
  #clock;
  #entries = new Map(); // key -> { value, deadline }
  #open = []; // for each open transaction: key -> the entry before it
  constructor(clock) {
    this.#clock = clock;
  }
  set(key, value) {
    this.#change(key, { value, deadline: Infinity });
  }
  setFor(key, value, seconds) {
    this.#change(key, { value, deadline: this.#clock.now() + seconds });
  }
  get(key) {
    return this.#isThere(key) ? this.#entries.get(key).value : "";
  }
  remove(key) {
    const there = this.#isThere(key);
    if (there) this.#change(key, undefined);
    return there;
  }
  keys() {
    return [...this.#entries.keys()].filter((key) => this.#isThere(key)).sort();
  }
  begin() {
    this.#open.push(new Map());
  }
  commit() {
    if (this.#open.length === 0) return false;
    const notes = this.#open.pop();
    if (this.#open.length > 0) notes.forEach((before, key) => this.#note(key, before));
    return true;
  }
  rollback() {
    if (this.#open.length === 0) return false;
    this.#open.pop().forEach((before, key) => this.#put(key, before));
    return true;
  }
  #isThere(key) {
    const entry = this.#entries.get(key);
    return entry !== undefined && this.#clock.now() < entry.deadline;
  }
  #change(key, entry) {
    if (this.#open.length > 0) this.#note(key, this.#entries.get(key));
    this.#put(key, entry);
  }
  #note(key, before) {
    const notes = this.#open[this.#open.length - 1];
    if (!notes.has(key)) notes.set(key, before);
  }
  #put(key, entry) {
    if (entry === undefined) this.#entries.delete(key);
    else this.#entries.set(key, entry);
  }
}

// ---- The program around your classes. ----
class HandClock extends Clock {
  time = 0;
  now() {
    return this.time;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const clock = new HandClock();
const stores = { a: new Store(clock), b: new Store(clock) };
for (const row of rows.slice(1)) {
  const [who, what, x, y, z] = row.trim().split(" ");
  if (who === "tick") {
    clock.time += Number(what);
    continue;
  }
  const store = stores[who];
  if (what === "set") store.set(x, y);
  else if (what === "setfor") store.setFor(x, z, Number(y));
  else if (what === "get") out.push(store.get(x) || "none");
  else if (what === "keys") {
    const keys = store.keys();
    out.push(keys.join(" ") || "-");
    keys.length = 0;
  } else if (what === "begin") store.begin();
  else if (what === "remove") out.push(store.remove(x) ? "yes" : "no");
  else out.push((what === "commit" ? store.commit() : store.rollback()) ? "yes" : "no");
}
console.log(out.join("\n"));
