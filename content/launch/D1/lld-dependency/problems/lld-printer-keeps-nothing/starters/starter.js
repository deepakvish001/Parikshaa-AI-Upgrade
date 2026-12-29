class Document {
  title() {
    throw new Error("write title in your class");
  }

  lineCount() {
    throw new Error("write lineCount in your class");
  }
}

class Printer {
  constructor(linesPerSheet) {} // TODO
  printDocument(document) {
    return 0;
  }

  sheetsUsed() {
    return 0;
  }

  lastTitle() {
    return "";
  }
}

// ---- The program around your classes. ----
class Paper extends Document {
  constructor(name) {
    super();
    this.name = name;
    this.lines = 0;
  }

  title() {
    return this.name;
  }

  lineCount() {
    return this.lines;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const papers = { a: new Paper("a"), b: new Paper("b"), c: new Paper("c") };
const printers = { 1: new Printer(10), 2: new Printer(25) };
for (const row of rows.slice(1)) {
  const [name, x, y] = row.trim().split(" ");
  if (name === "write") papers[x].lines += Number(y);
  else if (name === "clear") papers[x].lines = 0;
  else if (name === "rename") papers[x].name = y;
  else if (name === "print") out.push(printers[x].printDocument(papers[y]));
  else out.push(name === "used" ? printers[x].sheetsUsed() : printers[x].lastTitle());
}

console.log(out.join("\n"));
