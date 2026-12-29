class Plugin {
  handle(number) {
    throw new Error("write handle in your class");
  }
}

// A maker is any function: setting => a new Plugin

class PluginRegistry {
  #makers = new Map();
  register(name, maker) {
    if (this.#makers.has(name)) return false;
    this.#makers.set(name, maker);
    return true;
  }
  unregister(name) {
    return this.#makers.delete(name);
  }
  create(name, setting) {
    const maker = this.#makers.get(name);
    return maker ? maker(setting) : null;
  }
  names() {
    return [...this.#makers.keys()].sort();
  }
}

class RunningTotal extends Plugin {
  #sum;
  constructor(start) {
    super();
    this.#sum = start;
  }
  handle(number) {
    this.#sum += number;
    return this.#sum;
  }
  static install(registry) {
    return registry.register("total", (start) => new RunningTotal(start));
  }
}

class UpperLimit extends Plugin {
  #limit;
  constructor(limit) {
    super();
    this.#limit = limit;
  }
  handle(number) {
    return Math.min(number, this.#limit);
  }
  static install(registry) {
    return registry.register("limit", (limit) => new UpperLimit(limit));
  }
}

// ---- The program around your classes. ----
class Times extends Plugin {
  constructor(setting) {
    super();
    this.setting = setting;
  }
  handle(number) {
    return number * this.setting;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let calls = 0;
const own = (setting) => {
  calls++;
  return new Times(setting);
};
const registry = new PluginRegistry();
const items = new Map();
for (const row of rows.slice(1)) {
  const [name, a, b, c] = row.trim().split(" ");
  if (name === "install") out.push((a === "total" ? RunningTotal : UpperLimit).install(registry) ? "yes" : "no");
  else if (name === "own") out.push(registry.register(a, own) ? "yes" : "no");
  else if (name === "remove") out.push(registry.unregister(a) ? "yes" : "no");
  else if (name === "make") {
    const made = registry.create(b, Number(c));
    if (made) items.set(a, made);
    out.push(made ? "made" : "refused");
  } else if (name === "send") out.push(items.has(a) ? items.get(a).handle(Number(b)) : "none");
  else if (name === "names") {
    const got = registry.names();
    out.push(got.join(" ") || "-");
    got.push("changed");
  } else out.push(calls);
}
console.log(out.join("\n"));
