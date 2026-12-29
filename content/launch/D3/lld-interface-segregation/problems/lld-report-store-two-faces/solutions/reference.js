// JavaScript has no interfaces. The two roles are:
//   ReportReader: titles(), lines(title), authorOf(title)
//   ReportWriter: write(title, line), erase(title)

class ReaderFace {
  #reports;
  constructor(reports) {
    this.#reports = reports;
  }
  titles() {
    return [...this.#reports.keys()];
  }
  lines(title) {
    return [...(this.#reports.get(title)?.lines ?? [])];
  }
  authorOf(title) {
    return this.#reports.get(title)?.author ?? "-";
  }
}

class WriterFace {
  #reports;
  #author;
  constructor(reports, author) {
    this.#reports = reports;
    this.#author = author;
  }
  write(title, line) {
    if (!this.#reports.has(title)) this.#reports.set(title, { author: this.#author, lines: [] });
    if (!this.#owns(title)) return false;
    this.#reports.get(title).lines.push(line);
    return true;
  }
  erase(title) {
    return this.#owns(title) && this.#reports.delete(title);
  }
  #owns(title) {
    return this.#reports.get(title)?.author === this.#author;
  }
}

class ReportStore {
  #reports = new Map();
  reader() {
    return new ReaderFace(this.#reports);
  }
  writer(author) {
    return new WriterFace(this.#reports, author);
  }
}

// ---- The program around your classes. ----
class Office {
  store = new ReportStore();
  reader = this.store.reader();
  writers = new Map();
  writer(author) {
    if (!this.writers.has(author)) this.writers.set(author, this.store.writer(author));
    return this.writers.get(author);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const offices = new Map([["main", new Office()]]);
let now = offices.get("main");
const has = (f, names) => names.some((n) => typeof f[n] === "function");
const face = (f, word) =>
  has(f, ["titles", "lines", "authorOf"]) && has(f, ["write", "erase"]) ? "both" : word;
for (const row of rows.slice(1)) {
  const [what, a, b, c] = row.trim().split(" ");
  if (what === "use") {
    if (!offices.has(a)) offices.set(a, new Office());
    now = offices.get(a);
  } else if (what === "write") out.push(now.writer(a).write(b, c) ? "ok" : "no");
  else if (what === "erase") out.push(now.writer(a).erase(b) ? "ok" : "no");
  else if (what === "titles") out.push(now.reader.titles().join(" ") || "-");
  else if (what === "lines") out.push(now.reader.lines(a).join(" ") || "-");
  else if (what === "by") out.push(now.reader.authorOf(a));
  else if (what === "spoil") {
    for (const got of [now.reader.titles(), now.reader.lines(a)]) if (!Object.isFrozen(got)) got.push("junk");
  } else out.push(`reader ${face(now.reader, "read")} writer ${face(now.writer(a), "write")}`);
}
console.log(out.join("\n"));
