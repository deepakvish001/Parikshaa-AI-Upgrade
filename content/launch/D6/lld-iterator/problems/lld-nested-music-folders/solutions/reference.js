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

class OneSongWalk extends SongWalk {
  #name;
  #given = false;
  constructor(name) {
    super();
    this.#name = name;
  }
  hasNext() {
    return !this.#given;
  }
  next() {
    if (this.#given) return "none";
    this.#given = true;
    return this.#name;
  }
}

class Song extends Entry {
  #name;
  constructor(name) {
    super();
    this.#name = name;
  }
  walk() {
    return new OneSongWalk(this.#name);
  }
}

class FolderWalk extends SongWalk {
  #entries;
  #place = 0;
  #current = null;
  constructor(entries) {
    super();
    this.#entries = entries;
  }
  hasNext() {
    while (this.#current === null || !this.#current.hasNext()) {
      if (this.#place === this.#entries.length) return false;
      this.#current = this.#entries[this.#place++].walk();
    }
    return true;
  }
  next() {
    return this.hasNext() ? this.#current.next() : "none";
  }
}

class Folder extends Entry {
  #entries = [];
  add(entry) {
    this.#entries.push(entry);
  }
  walk() {
    return new FolderWalk(this.#entries);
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
