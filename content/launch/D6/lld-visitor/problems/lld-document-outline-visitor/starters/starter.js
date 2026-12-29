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
  constructor(title) {
    super();
    this.title = title; // TODO
  }

  add(node) {}
  accept(visitor) {}
}

class Paragraph extends Node {
  constructor(words) {
    super();
    this.words = words;
  }

  accept(visitor) {}
}

class Picture extends Node {
  constructor(name) {
    super();
    this.name = name;
  }

  accept(visitor) {}
}

class Outline extends DocVisitor {
  constructor(depth) {
    super();
  }

  lines() {
    return [];
  }
}

class WordCount extends DocVisitor {
  counts() {
    return [];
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
