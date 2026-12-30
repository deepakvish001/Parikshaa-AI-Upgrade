class Notes {
  constructor(shelf) {
    // TODO: keep what you need
  }

  add(now, name, text, life, views) {
    return true;
  }

  open(now, name) {
    return null;
  }

  keep(now, name, life) {
    return false;
  }

  sweep(now) {
  }
}

// ---- The program around your class. ----
/** Holds texts by number. It does not look whether a text is there already. */
class Shelf {
  constructor() {
    this.texts = new Map();
    this.last = 0;
  }

  put(text) {
    this.last += 1;
    this.texts.set(this.last, text);
    return this.last;
  }

  /** The text, or null if it was dropped. */
  get(number) {
    return this.texts.get(number) ?? null;
  }

  drop(number) {
    this.texts.delete(number);
  }
}

function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const shelf = new Shelf();
  const notes = new Notes(shelf);
  const out = [];
  for (const line of lines.slice(1)) {
    const [word, at, name, ...rest] = line.split(" ");
    const now = Number(at);
    if (word === "add") out.push(notes.add(now, name, rest[0], Number(rest[1]), Number(rest[2])) ? "added" : "busy");
    else if (word === "open") out.push(notes.open(now, name) ?? "none");
    else if (word === "keep") out.push(notes.keep(now, name, Number(rest[0])) ? "kept" : "none");
    else {
      notes.sweep(now);
      let letters = 0;
      for (const text of shelf.texts.values()) letters += text.length;
      out.push(`${shelf.texts.size} ${letters}`);
    }
  }

  console.log(out.join("\n"));
}

main();
