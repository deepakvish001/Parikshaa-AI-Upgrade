class Plugin {
  name() {
    throw new Error("write name in your class");
  }
  needs() {
    throw new Error("write needs in your class");
  }
  start() {
    throw new Error("write start in your class");
  }
  stop() {
    throw new Error("write stop in your class");
  }
}

class PluginHost {
  #plugins = new Map();
  #states = new Map();
  #running = [];
  add(plugin) {
    if (this.#plugins.has(plugin.name())) return false;
    this.#plugins.set(plugin.name(), plugin);
    this.#states.set(plugin.name(), "off");
    return true;
  }
  startAll() {
    const before = this.#running.length;
    const tried = new Set();
    for (const name of this.#plugins.keys()) this.#bringUp(name, tried);
    return this.#running.slice(before);
  }
  #isRunning(name) {
    return this.state(name) === "running";
  }
  #bringUp(name, tried) {
    if (!this.#plugins.has(name) || tried.has(name) || this.#isRunning(name)) return this.#isRunning(name);
    tried.add(name);
    const plugin = this.#plugins.get(name);
    this.#states.set(name, "blocked");
    let ready = true;
    for (const need of plugin.needs()) {
      if (!this.#bringUp(need, tried)) ready = false;
    }
    if (ready) {
      const good = plugin.start();
      this.#states.set(name, good ? "running" : "failed");
      if (good) this.#running.push(name);
    }
    return this.#isRunning(name);
  }
  stop(name) {
    if (!this.#isRunning(name)) return [];
    const going = new Set([name]);
    for (const other of this.#running) {
      if (this.#plugins.get(other).needs().some((need) => going.has(need))) going.add(other);
    }
    return this.#halt(going);
  }
  stopAll() {
    return this.#halt(new Set(this.#running));
  }
  #halt(going) {
    const order = this.#running.filter((name) => going.has(name)).reverse();
    for (const name of order) {
      this.#plugins.get(name).stop();
      this.#states.set(name, "off");
    }
    this.#running = this.#running.filter((name) => !going.has(name));
    return order;
  }
  state(name) {
    return this.#states.get(name) ?? "unknown";
  }
  running() {
    return [...this.#running];
  }
}

// ---- The program around your classes. ----
const out = [];

class Part extends Plugin {
  #name;
  #fails;
  #needs;
  constructor(name, fails, needs) {
    super();
    this.#name = name;
    this.#fails = fails;
    this.#needs = needs;
  }
  name() {
    return this.#name;
  }
  needs() {
    return this.#needs;
  }
  start() {
    this.#fails -= 1;
    const good = this.#fails < 0;
    out.push((good ? "+" : "!") + this.#name);
    return good;
  }
  stop() {
    out.push("-" + this.#name);
  }
}

function show(names) {
  out.push(names.join(" ") || "-");
  names.length = 0;
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
let host = new PluginHost();
for (const row of rows.slice(1)) {
  const [cmd, name, fails, , ...needs] = row.trim().split(" ");
  if (cmd === "new") host = new PluginHost();
  else if (cmd === "add") out.push(host.add(new Part(name, Number(fails), needs)) ? "ok" : "no");
  else if (cmd === "state") out.push(host.state(name));
  else if (cmd === "start") show(host.startAll());
  else if (cmd === "stop") show(host.stop(name));
  else if (cmd === "stopall") show(host.stopAll());
  else show(host.running());
}
console.log(out.join("\n"));
