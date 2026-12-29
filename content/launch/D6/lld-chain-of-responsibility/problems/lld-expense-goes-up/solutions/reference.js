class Approver {
  approve(amount) {
    throw new Error("write approve in your class");
  }
}

class Officer extends Approver {
  #name;
  #limit;
  #next = null;
  #away = false;
  #signed = 0;
  constructor(name, limit) {
    super();
    this.#name = name;
    this.#limit = limit;
  }
  setNext(next) {
    this.#next = next;
  }
  setAway(away) {
    this.#away = away;
  }
  approve(amount) {
    if (!this.#away && amount <= this.#limit) {
      this.#signed += amount;
      return this.#name;
    }
    return this.#next === null ? "nobody" : this.#next.approve(amount);
  }
  total() {
    return this.#signed;
  }
}

// ---- The program around your class. ----
class Board extends Approver {
  constructor(name, step) {
    super();
    this.name = name;
    this.step = step;
  }
  approve(amount) {
    return amount % this.step === 0 ? this.name : "nobody";
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const people = new Map();
for (const row of rows.slice(1)) {
  const [word, name, x] = row.trim().split(" ");
  if (word === "officer") people.set(name, new Officer(name, Number(x)));
  else if (word === "board") people.set(name, new Board(name, Number(x)));
  else if (word === "next") people.get(name).setNext(people.get(x));
  else if (word === "away" || word === "back") people.get(name).setAway(word === "away");
  else if (word === "claim") out.push(people.get(name).approve(Number(x)));
  else out.push(people.get(name).total());
}
console.log(out.join("\n"));
