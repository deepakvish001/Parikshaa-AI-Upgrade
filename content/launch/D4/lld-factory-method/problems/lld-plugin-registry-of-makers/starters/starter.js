class Plugin {
  handle(number) {
    throw new Error("write handle in your class");
  }
}

// A maker is any function: setting => a new Plugin

class PluginRegistry {
  register(name, maker) {
    return false; // TODO
  }

  unregister(name) {
    return false;
  }

  create(name, setting) {
    return null;
  }

  names() {
    return [];
  }
}

class RunningTotal extends Plugin {
  constructor(start) {
    super();
  }

  handle(number) {
    return 0;
  }

  static install(registry) {
    return false;
  }
}

class UpperLimit extends Plugin {
  constructor(limit) {
    super();
  }

  handle(number) {
    return 0;
  }

  static install(registry) {
    return false;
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
