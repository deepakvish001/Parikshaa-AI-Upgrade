class Notes {
  constructor(shelf) {
    this.shelf = shelf;
    this.notes = new Map(); // name -> { end, views, number }; views 0: no limit
    this.numbers = new Map(); // text -> its number on the shelf
    this.users = new Map(); // number -> how many notes point to it
    this.ends = new Map(); // second -> the names that may end in it; some are out of date
    this.swept = 0; // every second before this one is done with
  }

  /** Takes the note out; its text leaves the shelf with the last note that uses it. */
  letGo(name) {
    const { number } = this.notes.get(name);
    this.notes.delete(name);
    this.users.set(number, this.users.get(number) - 1);
    if (this.users.get(number) === 0) {
      this.users.delete(number);
      this.numbers.delete(this.shelf.get(number));
      this.shelf.drop(number);
    }
  }

  /** The live note with this name, or null. A note found past its end is let go. */
  live(now, name) {
    const note = this.notes.get(name) ?? null;
    if (note === null || note.end > now) return note;
    this.letGo(name);
    return null;
  }

  endsAt(second, name) {
    if (!this.ends.has(second)) this.ends.set(second, []);
    this.ends.get(second).push(name);
  }

  add(now, name, text, life, views) {
    if (this.live(now, name) !== null) return false;
    if (!this.numbers.has(text)) this.numbers.set(text, this.shelf.put(text));
    const number = this.numbers.get(text);
    this.users.set(number, (this.users.get(number) ?? 0) + 1);
    this.notes.set(name, { end: now + life, views, number });
    this.endsAt(now + life, name);
    return true;
  }

  open(now, name) {
    const note = this.live(now, name);
    if (note === null) return null;
    const text = this.shelf.get(note.number);
    if (note.views > 0) {
      note.views -= 1;
      if (note.views === 0) this.letGo(name);
    }
    return text;
  }

  keep(now, name, life) {
    const note = this.live(now, name);
    if (note === null) return false;
    note.end = now + life;
    this.endsAt(note.end, name);
    return true;
  }

  /** Time never goes back, so all sweeps together look at each second once. */
  sweep(now) {
    for (; this.swept <= now; this.swept++) {
      for (const name of this.ends.get(this.swept) ?? []) this.live(now, name);
      this.ends.delete(this.swept);
    }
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
