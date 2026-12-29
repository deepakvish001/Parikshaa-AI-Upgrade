class DocVisitor {
  enterSection(section) {
    return true;
  }
  leaveSection(section) {}
  visitParagraph(paragraph) {}
  visitPicture(picture) {}
}

class Node {
  accept(visitor) {
    throw new Error("write accept in your class");
  }
}

class Section extends Node {
  #parts = [];
  constructor(title) {
    super();
    this.title = title;
  }
  add(node) {
    this.#parts.push(node);
  }
  accept(visitor) {
    if (visitor.enterSection(this)) {
      for (const part of this.#parts) part.accept(visitor);
    }
    visitor.leaveSection(this);
  }
}

class Paragraph extends Node {
  constructor(words) {
    super();
    this.words = words;
  }
  accept(visitor) {
    visitor.visitParagraph(this);
  }
}

class Picture extends Node {
  constructor(name) {
    super();
    this.name = name;
  }
  accept(visitor) {
    visitor.visitPicture(this);
  }
}

class Outline extends DocVisitor {
  #depth;
  #numbers = [0]; // the last number used on each open level
  #lines = [];
  constructor(depth) {
    super();
    this.#depth = depth;
  }
  enterSection(section) {
    this.#numbers[this.#numbers.length - 1]++;
    this.#lines.push(`${this.#numbers.join(".")}:${section.title}`);
    this.#numbers.push(0);
    return this.#numbers.length <= this.#depth;
  }
  leaveSection(section) {
    this.#numbers.pop();
  }
  lines() {
    return [...this.#lines];
  }
}

class WordCount extends DocVisitor {
  #sections = [];
  #open = []; // the sections we are inside of
  enterSection(section) {
    const entry = { title: section.title, words: 0 };
    this.#sections.push(entry);
    this.#open.push(entry);
    return true;
  }
  leaveSection(section) {
    const done = this.#open.pop();
    if (this.#open.length) this.#open.at(-1).words += done.words;
  }
  visitParagraph(paragraph) {
    this.#open.at(-1).words += paragraph.words;
  }
  counts() {
    return this.#sections.map((s) => `${s.title}=${s.words}`);
  }
}

// ---- The program around your classes. ----
class Trace extends DocVisitor {
  calls = [];
  constructor(skip) {
    super();
    this.skip = skip;
  }
  enterSection(section) {
    this.calls.push("<" + section.title);
    return section.title !== this.skip;
  }
  leaveSection(section) {
    this.calls.push(">" + section.title);
  }
  visitParagraph(paragraph) {
    this.calls.push("p" + paragraph.words);
  }
  visitPicture(picture) {
    this.calls.push("@" + picture.name);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const docs = [];
let path = [];
for (const row of rows.slice(1)) {
  const [name, a] = row.trim().split(" ");
  const visit = (v) => {
    for (const doc of name.startsWith("shelf") ? docs : docs.slice(-1)) doc.accept(v);
    return v;
  };
  if (name === "doc") {
    path = [new Section(a)];
    docs.push(path[0]);
  } else if (name === "open") {
    const section = new Section(a);
    path.at(-1).add(section);
    path.push(section);
  } else if (name === "close") {
    if (path.length > 1) path.pop();
  } else if (name === "para") path.at(-1).add(new Paragraph(Number(a)));
  else if (name === "picture") path.at(-1).add(new Picture(a));
  else if (name === "trace") out.push(visit(new Trace(a)).calls.join(" "));
  else if (name === "outline" || name === "shelf") out.push(visit(new Outline(Number(a))).lines().join(" "));
  else out.push(visit(new WordCount()).counts().join(" "));
}
console.log(out.join("\n"));
