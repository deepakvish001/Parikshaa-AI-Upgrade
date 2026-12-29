class SongWalk {
  hasNext() {
    throw new Error("write hasNext in your class");
  }

  next() {
    throw new Error("write next in your class");
  }
}

class Entry {
  walk() {
    throw new Error("write walk in your class");
  }
}

class FolderWalk extends SongWalk {
  hasNext() {
    return false; // TODO
  }

  next() {
    return "none";
  }
}

class Song extends Entry {
  constructor(name) {
    super(); // TODO
  }

  walk() {
    return new FolderWalk();
  }
}

class Folder extends Entry {
  add(entry) {} // TODO
  walk() {
    return new FolderWalk();
  }
}

// ---- The program around your classes. ----
let log = [];

class RemoteWalk extends SongWalk {
  constructor(name, size) {
    super();
    this.name = name;
    this.size = size;
    this.at = 0;
  }

  hasNext() {
    return this.at < this.size;
  }

  next() {
    if (this.at === this.size) return "none";
    const song = `${this.name}-${++this.at}`;
    log.push("take:" + song);
    return song;
  }
}

class Remote extends Entry {
  constructor(name, size) {
    super();
    this.name = name;
    this.size = size;
  }

  walk() {
    log.push("open:" + this.name);
    return new RemoteWalk(this.name, this.size);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const folders = new Map([["lib", new Folder()]]);
const walks = new Map();
for (const row of rows.slice(1)) {
  const [name, a, b, n] = row.trim().split(" ");
  if (name === "folder" || name === "song" || name === "remote") {
    walks.clear();
    const entry = name === "song" ? new Song(b) : name === "remote" ? new Remote(b, Number(n)) : new Folder();
    folders.get(a).add(entry);
    if (name === "folder") folders.set(b, entry);
  } else if (name === "walk") walks.set(a, folders.get(b).walk());
  else if (name === "more") out.push(walks.get(a).hasNext() ? "yes" : "no");
  else if (name === "next") out.push(Array.from({ length: Number(b) }, () => walks.get(a).next()).join(" "));
  else {
    out.push(log.join(" ") || "-");
    log = [];
  }
}

console.log(out.join("\n"));
