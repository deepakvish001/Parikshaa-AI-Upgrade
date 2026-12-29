class Picture {
  name() {
    throw new Error("write name in your class");
  }
  show() {
    throw new Error("write show in your class");
  }
  isReady() {
    throw new Error("write isReady in your class");
  }
}

class Loader {
  load(name) {
    throw new Error("write load in your class");
  }
}

class LazyPicture extends Picture {
  #name;
  #loader;
  #size = null;
  constructor(name, loader) {
    super();
    this.#name = name;
    this.#loader = loader;
  }
  name() {
    return this.#name;
  }
  show() {
    if (this.#size === null) this.#size = this.#loader.load(this.#name);
    return `${this.#name} ${this.#size}`;
  }
  isReady() {
    return this.#size !== null;
  }
}

// ---- The program around your classes. ----
class Disk extends Loader {
  files = new Map();
  log = [];
  load(name) {
    this.log.push(name);
    return this.files.get(name) ?? 0;
  }
}

class PlainPicture extends Picture {
  constructor(name, loader) {
    super();
    this.title = name;
    this.size = loader.load(name);
  }
  name() {
    return this.title;
  }
  show() {
    return `${this.title} ${this.size}`;
  }
  isReady() {
    return true;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const disk = new Disk();
const album = [];
for (const row of rows.slice(1)) {
  const [cmd, a, b] = row.trim().split(" ");
  if (cmd === "file") disk.files.set(a, Number(b));
  else if (cmd === "add") album.push(new LazyPicture(a, disk));
  else if (cmd === "plain") album.push(new PlainPicture(a, disk));
  else if (cmd === "name") out.push(album[a - 1].name());
  else if (cmd === "show") out.push(album[a - 1].show());
  else if (cmd === "ready") out.push(album[a - 1].isReady() ? "yes" : "no");
  else {
    out.push(disk.log.join(" ") || "-");
    disk.log = [];
  }
}
console.log(out.join("\n"));
