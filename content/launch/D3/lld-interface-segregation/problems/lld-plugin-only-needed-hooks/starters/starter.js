class Log {
  lines = [];
  write(line) {
    this.lines.push(line);
  }
}

// JavaScript has no interfaces. A plug-in has name(), and any of these hooks:
//   onStart()   onSave(file)   onStop()

/** The old base class: all hooks, all empty. */
class FullPlugin {
  constructor(name, log) {
    this.myName = name;
    this.log = log;
  }

  name() {
    return this.myName;
  }

  onStart() {}
  onSave(file) {}
  onStop() {}
}

class Greeter extends FullPlugin {
  onStart() {
    this.log.write(`${this.myName} hello`);
  }
}

class SaveCounter extends FullPlugin {
  #count = 0;
  onSave(file) {
    this.#count++;
  }

  onStop() {
    this.log.write(`${this.myName} saved ${this.#count}`);
    this.#count = 0;
  }
}

class PluginHost {
  #plugins = [];
  #running = false;
  add(plugin) {
    if (!(plugin instanceof FullPlugin)) return false;
    if (this.#plugins.some((p) => p.name() === plugin.name())) return false;
    this.#plugins.push(plugin);
    if (this.#running) plugin.onStart();
    return true;
  }

  start() {
    if (this.#running) return false;
    this.#running = true;
    for (const p of this.#plugins) p.onStart();
    return true;
  }

  save(file) {
    if (this.#running) for (const p of this.#plugins) p.onSave(file);
    return this.#running;
  }

  stop() {
    if (!this.#running) return false;
    this.#running = false;
    for (const p of [...this.#plugins].reverse()) p.onStop();
    return true;
  }
}

// ---- The program around your classes. ----
class Named {
  constructor(name, log) {
    this.mine = name;
    this.out = log;
  }

  name() {
    return this.mine;
  }
}

class Door extends Named {
  onStart() {
    this.out.write(`${this.mine} opened`);
  }

  onStop() {
    this.out.write(`${this.mine} closed`);
  }
}

class Mirror extends Named {
  onSave(file) {
    this.out.write(`${this.mine} copied ${file}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const kinds = { greeter: Greeter, counter: SaveCounter, door: Door, mirror: Mirror };
const roles = { start: "onStart", save: "onSave", stop: "onStop" };
const log = new Log();
const host = new PluginHost();
const known = new Map();
for (const row of rows.slice(1)) {
  const [what, word] = row.trim().split(" ");
  if (kinds[what]) {
    const plugin = new kinds[what](word, log);
    log.write(host.add(plugin) ? "added" : "taken");
    if (!known.has(word)) known.set(word, plugin);
  } else if (what === "hooks") {
    const has = Object.keys(roles).filter((r) => typeof known.get(word)[roles[r]] === "function");
    log.write(has.join(" ") || "-");
  } else log.write(host[what](word) ? "ok" : "no");
}

console.log(log.lines.join("\n"));
