class Log {
  words = [];
  add(word) {
    this.words.push(word);
  }
}

class Build {
  run() {
    let result = "ok";
    for (const name of ["fetch", "compile", "test", "pack"]) {
      if (this.skips(name)) continue;
      try {
        this[name]();
      } catch (error) {
        result = `failed-${name}`;
        break;
      }
    }
    try {
      this.clean();
    } catch (error) {
      if (result === "ok") result = "failed-clean";
    }
    return result;
  }
  skips(step) {
    return false;
  }
  fetch() {}
  compile() {
    throw new Error("write compile in your class");
  }
  test() {}
  pack() {
    throw new Error("write pack in your class");
  }
  clean() {}
}

class LibraryBuild extends Build {
  #log;
  constructor(log) {
    super();
    this.#log = log;
  }
  compile() {
    this.#log.add("compile");
  }
  test() {
    this.#log.add("test");
  }
  pack() {
    this.#log.add("pack");
  }
  clean() {
    this.#log.add("clean");
  }
}

class QuickBuild extends LibraryBuild {
  skips(step) {
    return step === "test";
  }
}

// ---- The program around your classes. ----
class ScriptBuild extends Build {
  constructor(log, skipped, failing) {
    super();
    this.log = log;
    this.skipped = skipped.split(",");
    this.failing = failing.split(",");
  }
  step(name) {
    this.log.add(name);
    if (this.failing.includes(name)) throw new Error(name);
  }
  skips(step) {
    return this.skipped.includes(step);
  }
  fetch() {
    this.step("fetch");
  }
  compile() {
    this.step("compile");
  }
  test() {
    this.step("test");
  }
  pack() {
    this.step("pack");
  }
  clean() {
    this.step("clean");
  }
}

class ChangedBuild extends Build {
  constructor(log, fresh) {
    super();
    this.log = log;
    this.fresh = fresh;
    this.idle = false;
  }
  skips(step) {
    return this.idle && (step === "test" || step === "pack");
  }
  compile() {
    this.log.add("compile");
    this.idle = !this.fresh;
  }
  test() {
    this.log.add("test");
  }
  pack() {
    this.log.add("pack");
  }
  clean() {
    this.log.add("clean");
    this.idle = false;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const log = new Log();
const out = [];
let build = null;
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "library") build = new LibraryBuild(log);
  else if (name === "quick") build = new QuickBuild(log);
  else if (name === "script") build = new ScriptBuild(log, a, b);
  else if (name === "changed") build = new ChangedBuild(log, a === "1");
  log.words = [];
  const result = build.run();
  out.push([...log.words, result].join(" "));
}
console.log(out.join("\n"));
