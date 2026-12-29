class LogFile {
  constructor(name, kb, age) {
    this.name = name;
    this.kb = kb;
    this.age = age;
  }
}

class Remover {
  remove(file) {
    throw new Error("write remove in your class");
  }
}

class LogChooser {
  #days;
  #keep;
  constructor(days, keep) {
    this.#days = days;
    this.#keep = keep;
  }
  choose(files) {
    const order = [...files].sort((a, b) => b.age - a.age || (a.name < b.name ? -1 : 1));
    return order.slice(0, Math.max(0, order.length - this.#keep)).filter((f) => f.age >= this.#days);
  }
}

class DryRemover extends Remover {
  remove(file) {
    return true;
  }
}

class CleanReport {
  #removed = 0;
  #freed = 0;
  #failed = [];
  addRemoved(file) {
    this.#removed++;
    this.#freed += file.kb;
  }
  addFailed(file) {
    this.#failed.push(file.name);
  }
  text() {
    return `removed ${this.#removed} freed ${this.#freed} failed ${this.#failed.join(" ") || "-"}`;
  }
}

class LogCleaner {
  #chooser;
  constructor(chooser) {
    this.#chooser = chooser;
  }
  run(files, remover) {
    const report = new CleanReport();
    for (const file of this.#chooser.choose(files)) {
      if (remover.remove(file)) report.addRemoved(file);
      else report.addFailed(file);
    }
    return report;
  }
}

// ---- The program around your classes. ----
const out = [];

class DiskRemover extends Remover {
  constructor(locked) {
    super();
    this.locked = locked;
    this.gone = new Set();
  }
  remove(file) {
    const free = !this.locked.has(file.name);
    out.push(`${free ? "rm" : "locked"} ${file.name}`);
    if (free) this.gone.add(file.name);
    return free;
  }
}

const names = (files) => files.map((f) => f.name).join(" ") || "-";
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const locked = new Set();
let files = [];
let chooser = null;
let cleaner = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "rule") {
    chooser = new LogChooser(Number(a[0]), Number(a[1]));
    cleaner = new LogCleaner(chooser);
  } else if (name === "file") files.push(new LogFile(a[0], Number(a[1]), Number(a[2])));
  else if (name === "lock") locked.add(a[0]);
  else if (name === "choose") out.push(names(chooser.choose(files)));
  else if (name === "files") out.push(names(files));
  else if (name === "dry") out.push(cleaner.run(files, new DryRemover()).text());
  else {
    const disk = new DiskRemover(locked);
    const text = cleaner.run(files, disk).text();
    out.push(text);
    files = files.filter((f) => !disk.gone.has(f.name));
  }
}
console.log(out.join("\n"));
