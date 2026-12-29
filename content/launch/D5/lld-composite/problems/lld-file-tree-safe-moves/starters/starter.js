class Node {
  constructor(name) {} // TODO
  name() {
    return "";
  }

  size() {
    return 0;
  }

  path() {
    return "";
  }

  moveTo(folder) {
    return "";
  }
}

class File extends Node {
  constructor(name, kb) {
    super(name);
  }
}

class Folder extends Node {
  names() {
    return [];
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
