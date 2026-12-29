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
  // TODO
  add(plugin) {
    return false;
  }

  startAll() {
    return [];
  }

  stop(name) {
    return [];
  }

  stopAll() {
    return [];
  }

  state(name) {
    return "";
  }

  running() {
    return [];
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
