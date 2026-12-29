class Printer {
  static forFloor(floor) {
    return new Printer(); // TODO
  }

  static share(floor, other) {
    return false;
  }

  static floors() {
    return [];
  }

  static made() {
    return 0;
  }

  home() {
    return 0;
  }

  add(paper) {}
  printNext() {
    return "";
  }

  waiting() {
    return 0;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
for (const row of rows.slice(1)) {
  const [name, a, b] = row.trim().split(" ");
  if (name === "floors") {
    const floors = Printer.floors();
    out.push(floors.join(" ") || "-");
    floors.length = 0;
  } else if (name === "made") out.push(Printer.made());
  else if (name === "share") out.push(Printer.share(Number(a), Number(b)) ? "yes" : "no");
  else {
    const printer = Printer.forFloor(Number(a));
    const second = name === "same" ? Printer.forFloor(Number(b)) : printer;
    if (!printer || !second) out.push("no-floor");
    else if (name === "same") out.push(printer === second ? "yes" : "no");
    else if (name === "add") printer.add(b);
    else if (name === "next") out.push(printer.printNext());
    else out.push(name === "waiting" ? printer.waiting() : printer.home());
  }
}

console.log(out.join("\n"));
