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
  #at;
  #text;
  #place = 0;
  constructor(at, text) {
    super();
    this.#at = at;
    this.#text = text;
  }
  run(page) {
    this.#place = page.insert(this.#at, this.#text);
  }
  undo(page) {
    page.remove(this.#place, this.#text.length);
  }
}

class Erase extends Command {
  #at;
  #count;
  #gone = "";
  constructor(at, count) {
    super();
    this.#at = at;
    this.#count = count;
  }
  run(page) {
    this.#gone = page.remove(this.#at, this.#count);
  }
  undo(page) {
    page.insert(this.#at, this.#gone);
  }
}

class Editor {
  #page;
  #limit;
  #done = [];
  #undone = [];
  constructor(page, limit) {
    this.#page = page;
    this.#limit = limit;
  }
  run(command) {
    command.run(this.#page);
    this.#done.push(command);
    this.#undone = [];
    if (this.#done.length > this.#limit) this.#done.shift();
  }
  undo() {
    if (!this.#done.length) return false;
    const command = this.#done.pop();
    command.undo(this.#page);
    this.#undone.push(command);
    return true;
  }
  redo() {
    if (!this.#undone.length) return false;
    const command = this.#undone.pop();
    command.run(this.#page);
    this.#done.push(command);
    return true;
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
