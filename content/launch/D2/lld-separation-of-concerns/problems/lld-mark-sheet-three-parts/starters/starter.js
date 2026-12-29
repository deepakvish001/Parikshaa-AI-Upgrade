class SheetPrinter {
  show(sheet) {
    throw new Error("write show in your class");
  }
}

// The old function. It works, but it has only one form.
function oldMarkSheet(row) {
  const words = row.split(" ");
  let total = 0;
  let result = "pass";
  for (const word of words.slice(1)) {
    total += Number(word);
    if (Number(word) < 33) result = "fail";
  }

  const percent = Math.floor(total / (words.length - 1));
  return `${words[0]} total ${total} percent ${percent} ${result}`;
}

class MarkSheet {
  constructor(name, marks) {} // TODO
  name() {
    return "";
  }

  total() {
    return 0;
  }

  percent() {
    return 0;
  }

  passed() {
    return false;
  }
}

class SheetReader {
  read(row) {
    return new MarkSheet("", []);
  }
}

class LongPrinter extends SheetPrinter {
  show(sheet) {
    return "";
  }
}

class ShortPrinter extends SheetPrinter {
  show(sheet) {
    return "";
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
