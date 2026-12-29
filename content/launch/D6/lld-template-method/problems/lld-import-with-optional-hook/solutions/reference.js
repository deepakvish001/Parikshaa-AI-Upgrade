class Store {
  save(record) {
    throw new Error("write save in your class");
  }
  close(saved) {
    throw new Error("write close in your class");
  }
}

class Importer {
  #store;
  constructor(store) {
    this.#store = store;
  }
  run(rows) {
    let saved = 0;
    for (const row of rows) {
      let record = this.parse(row);
      if (record) record = this.change(record);
      if (!record) continue;
      this.#store.save(record);
      saved++;
    }
    this.#store.close(saved);
    return saved;
  }
  parse(row) {
    throw new Error("write parse in your class");
  }
  change(record) {
    return record;
  }
}

class PlainImporter extends Importer {
  parse(row) {
    return row;
  }
}

class PairImporter extends Importer {
  parse(row) {
    const parts = row.split("=");
    return parts.length === 2 && parts[0] && parts[1] ? parts.join(":") : "";
  }
}

// ---- The program around your classes. ----
class Notebook extends Store {
  words = [];
  save(record) {
    this.words.push(record);
  }
  close(saved) {
    this.words.push(`closed-${saved}`);
  }
}

class FirstImporter extends Importer {
  parse(row) {
    return row[0];
  }
}

class TaggedImporter extends PairImporter {
  change(record) {
    return "vip-" + record;
  }
}

class OnceImporter extends PlainImporter {
  seen = new Set();
  change(record) {
    if (this.seen.has(record)) return "";
    this.seen.add(record);
    return record;
  }
}

const lines = require("fs").readFileSync(0, "utf8").trim().split("\n");
const store = new Notebook();
const kinds = {
  plain: new PlainImporter(store),
  pair: new PairImporter(store),
  first: new FirstImporter(store),
  tagged: new TaggedImporter(store),
  once: new OnceImporter(store),
};
const out = [];
for (const text of lines.slice(1)) {
  const [kind, , ...rows] = text.trim().split(" ");
  store.words = [];
  const saved = kinds[kind].run(rows);
  out.push([saved, ...store.words].join(" "));
}
console.log(out.join("\n"));
