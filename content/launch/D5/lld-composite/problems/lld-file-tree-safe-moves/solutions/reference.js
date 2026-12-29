class Node {
  #name;
  #folder = null;
  constructor(name) {
    this.#name = name;
  }
  name() {
    return this.#name;
  }
  size() {
    throw new Error("every kind of node has its own size");
  }
  path() {
    return this.#folder ? `${this.#folder.path()}/${this.#name}` : this.#name;
  }
  moveTo(folder) {
    for (let up = folder; up; up = up.#folder) if (up === this) return "loop";
    if (this.#folder === folder) return "ok";
    if (folder.names().includes(this.#name)) return "taken";
    if (this.#folder) this.#folder.letGo(this);
    folder.take(this);
    this.#folder = folder;
    return "ok";
  }
}

class File extends Node {
  #kb;
  constructor(name, kb) {
    super(name);
    this.#kb = kb;
  }
  size() {
    return this.#kb;
  }
}

class Folder extends Node {
  #nodes = [];
  size() {
    return this.#nodes.reduce((sum, n) => sum + n.size(), 0);
  }
  names() {
    return this.#nodes.map((n) => n.name());
  }
  take(node) {
    this.#nodes.push(node);
  }
  letGo(node) {
    this.#nodes.splice(this.#nodes.indexOf(node), 1);
  }
}

// ---- The program around your classes. ----
class LogFile extends Node {
  constructor(name, kb) {
    super(name);
    this.kb = kb;
  }
  size() {
    return this.kb;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const nodes = new Map();
for (const row of rows.slice(1)) {
  const [name, key, a, b] = row.trim().split(" ");
  const node = nodes.get(key);
  if (name === "file") nodes.set(key, new File(a, Number(b)));
  else if (name === "folder") nodes.set(key, new Folder(a));
  else if (name === "log") nodes.set(key, new LogFile(a, Number(b)));
  else if (name === "move") out.push(node.moveTo(nodes.get(a)));
  else if (name === "size") out.push(node.size());
  else if (name === "path") out.push(node.path());
  else if (name === "names") {
    node.names().length = 0;
    out.push(node.names().join(" ") || "-");
  } else node.kb += Number(a);
}
console.log(out.join("\n"));
