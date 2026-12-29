// JavaScript has no interfaces. An old address has line1, line2 and setLines;
// a new address has house, street, town, pin and change.

class TwoWayAddress {
  constructor(card) {} // TODO
  line1() {
    return "";
  }

  line2() {
    return "";
  }

  setLines(line1, line2) {}
  house() {
    return "";
  }

  street() {
    return "";
  }

  town() {
    return "";
  }

  pin() {
    return 0;
  }

  change(field, value) {
    return false;
  }
}

// ---- The program around your classes. ----
class PaperCard {
  constructor(line1, line2) {
    this.lines = [line1, line2];
    this.writes = 0;
  }

  line1() {
    return this.lines[0];
  }

  line2() {
    return this.lines[1];
  }

  setLines(line1, line2) {
    this.lines = [line1, line2];
    this.writes++;
  }
}

const oldOffice = (a) => `${a.line1()} ${a.line2()}`;
const newOffice = (a) => `${a.house()} ${a.street()} ${a.town()} ${a.pin()}`;

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const papers = new Map();
const cards = new Map();
for (const row of rows.slice(1)) {
  const [name, who, a, b] = row.trim().split(" ");
  const card = cards.get(who);
  if (name === "card") {
    papers.set(who, new PaperCard(a, b));
    cards.set(who, new TwoWayAddress(papers.get(who)));
  } else if (name === "old") out.push(oldOffice(card));
  else if (name === "new") out.push(newOffice(card));
  else if (name === "change") out.push(card.change(a, b) ? "ok" : "refused");
  else if (name === "lines") card.setLines(a, b);
  else if (name === "paper") papers.get(who).lines = [a, b];
  else if (name === "wrap") cards.set(who, new TwoWayAddress(card));
  else out.push(papers.get(who).writes);
}

console.log(out.join("\n"));
