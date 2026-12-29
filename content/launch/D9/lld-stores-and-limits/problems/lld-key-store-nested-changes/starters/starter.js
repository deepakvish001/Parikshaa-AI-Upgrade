class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

class Store {
  constructor(clock) {} // TODO
  set(key, value) {}
  setFor(key, value, seconds) {}
  get(key) {
    return "";
  }

  remove(key) {
    return false;
  }

  keys() {
    return [];
  }

  begin() {}
  commit() {
    return false;
  }

  rollback() {
    return false;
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
