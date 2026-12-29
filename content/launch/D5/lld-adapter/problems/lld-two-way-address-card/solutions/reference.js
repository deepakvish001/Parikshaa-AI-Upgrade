// JavaScript has no interfaces. An old address has line1, line2 and setLines;
// a new address has house, street, town, pin and change.

class TwoWayAddress {
  #card;
  constructor(card) {
    this.#card = card;
  }
  line1() {
    return this.#card.line1();
  }
  line2() {
    return this.#card.line2();
  }
  setLines(line1, line2) {
    this.#card.setLines(line1, line2);
  }
  // House, street, town and pin as the card holds them now.
  #parts() {
    const [house, street] = this.#card.line1().split(",");
    const second = this.#card.line2();
    const dash = second.lastIndexOf("-");
    return { house, street, town: second.slice(0, dash).toLowerCase(), pin: second.slice(dash + 1) };
  }
  house() {
    return this.#parts().house;
  }
  street() {
    return this.#parts().street;
  }
  town() {
    return this.#parts().town;
  }
  pin() {
    return Number(this.#parts().pin);
  }
  change(field, value) {
    if (!["house", "street", "town", "pin"].includes(field)) return false;
    if (field === "pin" && !/^[1-9][0-9]{5}$/.test(value)) return false;
    const p = { ...this.#parts(), [field]: value };
    this.setLines(`${p.house},${p.street}`, `${p.town.toUpperCase()}-${p.pin}`);
    return true;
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
