class Log {
  lines = [];
  write(line) {
    this.lines.push(line);
  }
}

// JavaScript has no interfaces. A plug-in has name(), and any of these hooks:
//   onStart()   onSave(file)   onStop()

class Greeter {
  #name;
  #log;
  constructor(name, log) {
    this.#name = name;
    this.#log = log;
  }
  name() {
    return this.#name;
  }
  onStart() {
    this.#log.write(`${this.#name} hello`);
  }
}

class SaveCounter {
  #name;
  #log;
  #count = 0;
  constructor(name, log) {
    this.#name = name;
    this.#log = log;
  }
  name() {
    return this.#name;
  }
  onSave(file) {
    this.#count++;
  }
  onStop() {
    this.#log.write(`${this.#name} saved ${this.#count}`);
    this.#count = 0;
  }
}

class PluginHost {
  #names = new Set();
  #lists = { onStart: [], onSave: [], onStop: [] };
  #running = false;
  add(plugin) {
    if (this.#names.has(plugin.name())) return false;
    this.#names.add(plugin.name());
    for (const [hook, list] of Object.entries(this.#lists)) {
      if (typeof plugin[hook] === "function") list.push(plugin);
    }
    if (this.#running && plugin.onStart) plugin.onStart();
    return true;
  }
  start() {
    if (this.#running) return false;
    this.#running = true;
    for (const p of this.#lists.onStart) p.onStart();
    return true;
  }
  save(file) {
    if (!this.#running) return false;
    for (const p of this.#lists.onSave) p.onSave(file);
    return true;
  }
  stop() {
    if (!this.#running) return false;
    this.#running = false;
    for (const p of [...this.#lists.onStop].reverse()) p.onStop();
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
