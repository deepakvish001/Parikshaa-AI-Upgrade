class Readable {
  lines() {
    throw new Error("write lines in your class");
  }
}

class Writable extends Readable {
  add(line) {
    throw new Error("write add in your class");
  }

  replace(number, line) {
    throw new Error("write replace in your class");
  }
}

class Draft extends Writable {
  constructor() {
    super();
    this._lines = [];
  }

  lines() {
    return this._lines;
  }

  add(line) {
    this._lines.push(line);
  }

  replace(number, line) {
    if (number < 1 || number > this._lines.length) return false;
    this._lines[number - 1] = line;
    return true;
  }
}

class SealedCopy extends Draft {
  constructor(source) {
    super();
    this._lines = source.lines();
  }

  add(line) {
    throw new Error("this paper is sealed");
  }

  replace(number, line) {
    throw new Error("this paper is sealed");
  }
}

class LiveView extends Draft {
  constructor(source) {
    super();
    this._source = source;
  }

  lines() {
    return this._source.lines();
  }

  add(line) {
    throw new Error("this is only a view");
  }

  replace(number, line) {
    throw new Error("this is only a view");
  }
}

class Shelf {
  add(name, paper) {} // TODO
  withWord(word) {
    return [];
  }
}

// ---- The program around your classes. ----
class Notice extends Readable {
  constructor(k) {
    super();
    this.k = k;
  }

  lines() {
    return Array.from({ length: this.k }, (_, i) => `notice ${i + 1}`);
  }
}

function write(paper, what, words) {
  if (!(paper instanceof Writable)) return "read-only";
  try {
    if (what === "replace") return paper.replace(Number(words[0]), words.slice(1).join(" ")) ? "done" : "no-line";
    paper.add(words.join(" "));
    return "added";
  } catch (e) {
    return "broken";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const papers = new Map();
const shelf = new Shelf();
const makers = {
  draft: () => new Draft(),
  seal: (more) => new SealedCopy(papers.get(more)),
  view: (more) => new LiveView(papers.get(more)),
  notice: (more) => new Notice(Number(more)),
};

for (const row of rows.slice(1)) {
  const [what, name, ...rest] = row.trim().split(" ");
  if (makers[what]) {
    const paper = makers[what](rest[0]);
    papers.set(name, paper);
    shelf.add(name, paper);
  } else if (what === "read") out.push(papers.get(name).lines().join(" / ") || "-");
  else if (what === "scribble") papers.get(name).lines().unshift("scribble");
  else if (what === "find") out.push(shelf.withWord(name).join(" ") || "-");
  else out.push(write(papers.get(name), what, rest));
}

console.log(out.join("\n"));
