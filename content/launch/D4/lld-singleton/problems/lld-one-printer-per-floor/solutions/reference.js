class Printer {
  static #byFloor = new Map();
  static #made = 0;
  #home;
  #papers = [];
  constructor(home) {
    this.#home = home;
    Printer.#made += 1;
  }
  static #isFloor(floor) {
    return 1 <= floor && floor <= 30;
  }
  static forFloor(floor) {
    if (!Printer.#isFloor(floor)) return null;
    if (!Printer.#byFloor.has(floor)) Printer.#byFloor.set(floor, new Printer(floor));
    return Printer.#byFloor.get(floor);
  }
  static share(floor, other) {
    if (!Printer.#isFloor(floor) || !Printer.#isFloor(other)) return false;
    if (floor === other || Printer.#byFloor.has(floor)) return false;
    Printer.#byFloor.set(floor, Printer.forFloor(other));
    return true;
  }
  static floors() {
    return [...Printer.#byFloor.keys()].sort((a, b) => a - b);
  }
  static made() {
    return Printer.#made;
  }
  home() {
    return this.#home;
  }
  add(paper) {
    this.#papers.push(paper);
  }
  printNext() {
    return this.#papers.length ? this.#papers.shift() : "-";
  }
  waiting() {
    return this.#papers.length;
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
