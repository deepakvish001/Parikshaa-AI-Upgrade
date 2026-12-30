class Folder {
  constructor() {
    this.held = new Set();
    this.counter = 0;
    this.files = new Map(); // name -> { version, laptop, blocks }, the laptop that stored it
  }

  give(block) {
    this.held.add(block);
  }

  /** The only place where a file changes, so every change gets a version and an author. */
  store(laptop, name, blocks) {
    this.counter += 1;
    this.files.set(name, { version: this.counter, laptop, blocks });
    return this.counter;
  }

  /** blocks is null when the laptop deleted the file. */
  push(laptop, name, base, blocks) {
    const missing = [...new Set(blocks ?? [])].filter((block) => !this.held.has(block));
    if (missing.length > 0) return { word: "need", missing };

    const file = this.files.get(name) ?? { version: 0, laptop: null, blocks: null };
    const isNow = (content) => JSON.stringify(content) === JSON.stringify(blocks);
    if (isNow(file.blocks)) return { word: "same", name, version: file.version };
    if (base === file.version || file.laptop === laptop) return { word: "saved", name, version: this.store(laptop, name, blocks) };

    // Another laptop changed the file in between.
    if (blocks === null) return { word: "kept", name, version: file.version };
    if (file.blocks === null) return { word: "saved", name, version: this.store(laptop, name, blocks) };
    for (let k = 1; ; k++) {
      const copy = `${name}~${laptop}~${k}`;
      const there = this.files.get(copy);
      if (there === undefined) return { word: "copy", name: copy, version: this.store(laptop, copy, blocks) };
      if (isNow(there.blocks)) return { word: "copy", name: copy, version: there.version };
    }
  }

  changes(since) {
    const news = [...this.files].map(([name, { version, blocks }]) => ({ version, name, blocks }));
    return news.filter(({ version }) => version > since).sort((a, b) => a.version - b.version);
  }
}

// ---- The program around your class: the laptops and the line. ----
class Laptop {
  constructor(name, out) {
    Object.assign(this, { name, out, last: 0 });
    this.files = new Map(); // file name -> { version, blocks }, the version it is based on
    this.unsent = new Set();
  }

  change(file, blocks) {
    this.files.set(file, { version: this.files.get(file)?.version ?? 0, blocks });
    this.unsent.add(file);
  }

  pushAll(folder) {
    for (const file of [...this.unsent].sort()) {
      const { version, blocks } = this.files.get(file);
      const push = () => folder.push(this.name, file, version, blocks && [...blocks]);
      let gave = 0;
      let answer = push();
      if (answer.word === "need") {
        for (const block of answer.missing) folder.give(block);
        gave = answer.missing.length;
        answer = push();
      }
      this.out.push(`${this.name} ${answer.word} ${answer.name} ${answer.version} gave ${gave}`);
    }
  }

  sync(folder) {
    this.pushAll(folder);
    this.unsent.clear();
    for (const { version, name, blocks } of folder.changes(this.last)) {
      this.files.set(name, { version, blocks });
      this.last = version;
    }
    const names = [...this.files.keys()].sort().filter((name) => this.files.get(name).blocks !== null);
    const shown = names.map((name) => `${name}:${this.files.get(name).version}:${this.files.get(name).blocks.join(",")}`);
    this.out.push(`${this.name} has ${shown.join(" ") || "nothing"}`);
  }
}

function main() {
  const [, ...lines] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const folder = new Folder();
  const laptops = new Map();
  const out = [];
  for (const line of lines) {
    const [word, who, file, blocks] = line.trim().split(" ");
    if (!laptops.has(who)) laptops.set(who, new Laptop(who, out));
    const laptop = laptops.get(who);
    if (word === "edit") {
      laptop.change(file, blocks.split(","));
    } else if (word === "del") {
      laptop.change(file, null);
    } else if (word === "sync") {
      laptop.sync(folder);
    } else {
      laptop.pushAll(folder);
      out.push(`${who} lost`);
    }
  }
  console.log(out.join("\n"));
}

main();
