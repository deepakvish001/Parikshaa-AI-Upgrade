class Page {
  #text = "";
  text() {
    return this.#text;
  }

  insert(at, text) {
    const place = Math.min(at, this.#text.length);
    this.#text = this.#text.slice(0, place) + text + this.#text.slice(place);
    return place;
  }

  remove(at, count) {
    const gone = this.#text.slice(at, at + count);
    this.#text = this.#text.slice(0, at) + this.#text.slice(at + count);
    return gone;
  }
}

class Command {
  run(page) {
    throw new Error("write run in your class");
  }

  undo(page) {
    throw new Error("write undo in your class");
  }
}

class Insert extends Command {
  constructor(at, text) {
    super(); // TODO
  }

  run(page) {}
  undo(page) {}
}

class Erase extends Command {
  constructor(at, count) {
    super();
  }

  run(page) {}
  undo(page) {}
}

class Editor {
  constructor(page, limit) {}
  run(command) {}
  undo() {
    return false;
  }

  redo() {
    return false;
  }
}

// ---- The program around your classes. ----
class Paint extends Command {
  constructor(paper, colour) {
    super();
    this.paper = paper;
    this.colour = colour;
  }

  run() {
    this.old = this.paper.colour;
    this.paper.colour = this.colour;
  }

  undo() {
    this.paper.colour = this.old;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let page = new Page();
let paper = { colour: "white" };
let editor = new Editor(page, 100);
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "open") {
    page = new Page();
    paper = { colour: "white" };
    editor = new Editor(page, Number(a));
  } else if (name === "insert") editor.run(new Insert(Number(a), b));
  else if (name === "erase") editor.run(new Erase(Number(a), Number(b)));
  else if (name === "paint") editor.run(new Paint(paper, a));
  else if (name === "show") out.push((page.text() || "-") + " " + paper.colour);
  else out.push((name === "undo" ? editor.undo() : editor.redo()) ? "yes" : "no");
}

console.log(out.join("\n"));
