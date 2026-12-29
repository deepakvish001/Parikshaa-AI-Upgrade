class SheetPrinter {
  show(sheet) {
    throw new Error("write show in your class");
  }
}

const PASS_MARK = 33;

class MarkSheet {
  #name;
  #marks;
  constructor(name, marks) {
    this.#name = name;
    this.#marks = [...marks];
  }
  name() {
    return this.#name;
  }
  total() {
    return this.#marks.reduce((sum, mark) => sum + mark, 0);
  }
  percent() {
    return Math.floor(this.total() / this.#marks.length);
  }
  passed() {
    return this.#marks.every((mark) => mark >= PASS_MARK);
  }
}

class SheetReader {
  read(row) {
    const [name, ...marks] = row.split(" ");
    return new MarkSheet(name, marks.map(Number));
  }
}

const resultWord = (sheet) => (sheet.passed() ? "pass" : "fail");

class LongPrinter extends SheetPrinter {
  show(sheet) {
    return `${sheet.name()} total ${sheet.total()} percent ${sheet.percent()} ${resultWord(sheet)}`;
  }
}

class ShortPrinter extends SheetPrinter {
  show(sheet) {
    return `${sheet.name()} ${sheet.percent()}% ${resultWord(sheet)}`;
  }
}

// ---- The program around your classes. ----
class BoardPrinter extends SheetPrinter {
  show(sheet) {
    return `${sheet.total()} ${sheet.name()} ${sheet.passed() ? "pass" : "fail"}`;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const printers = { long: new LongPrinter(), short: new ShortPrinter(), board: new BoardPrinter() };
const reader = new SheetReader();
const sheets = [];
const marks = [];
const out = [];
for (const line of rows.slice(1)) {
  const [name, ...rest] = line.trim().split(" ");
  if (name === "row") {
    sheets.push(reader.read(rest.join(" ")));
  } else if (name === "made") {
    marks.length = 0;
    marks.push(...rest.slice(1).map(Number));
    sheets.push(new MarkSheet(rest[0], marks));
  } else {
    out.push(printers[name].show(sheets[Number(rest[0]) - 1]));
  }
}
console.log(out.join("\n"));
