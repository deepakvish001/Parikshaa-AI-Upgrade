class Book {
  static #one = null;
  #dues = new Map();
  #lastRoll = 0;
  #lastReceipt = 0;
  static getInstance() {
    if (Book.#one === null) Book.#one = new Book();
    return Book.#one;
  }

  enrol(name, fee) {
    if (this.#dues.has(name)) return 0;
    this.#dues.set(name, fee);
    this.#lastRoll += 1;
    return this.#lastRoll;
  }

  due(name) {
    return this.#dues.get(name) ?? 0;
  }

  lowerDue(name, amount) {
    this.#dues.set(name, this.due(name) - amount);
  }

  nextReceipt() {
    this.#lastReceipt += 1;
    return this.#lastReceipt;
  }

  owing() {
    return [...this.#dues.keys()].filter((name) => this.due(name) > 0);
  }
}

class Admissions {
  #fee;
  constructor(book, fee) {
    this.#fee = fee; // TODO: the book is not used yet
  }

  admit(name) {
    return Book.getInstance().enrol(name, this.#fee);
  }
}

class FeeDesk {
  #taken = 0;
  constructor(book) {}
  pay(name, amount) {
    if (amount > Book.getInstance().due(name)) return 0;
    Book.getInstance().lowerDue(name, amount);
    this.#taken += amount;
    return Book.getInstance().nextReceipt();
  }

  taken() {
    return this.#taken;
  }
}

class Report {
  constructor(book) {}
  owing() {
    return Book.getInstance().owing();
  }

  totalDue() {
    return this.owing().reduce((sum, name) => sum + Book.getInstance().due(name), 0);
  }
}

class School {
  #fee;
  constructor(fee) {
    this.#fee = fee;
  }

  book() {
    return Book.getInstance();
  }

  admissions() {
    return new Admissions(this.book(), this.#fee);
  }

  feeDesk(number) {
    return new FeeDesk(this.book());
  }

  report() {
    return new Report(this.book());
  }

  transfer(name, other) {
    return 0;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const schools = new Map();
for (const row of rows.slice(1)) {
  const [name, s, a, b, c] = row.trim().split(" ");
  if (name === "school") {
    schools.set(s, new School(Number(a)));
    continue;
  }

  const school = schools.get(s);
  if (name === "admit") out.push(school.admissions().admit(a));
  else if (name === "pay") out.push(school.feeDesk(Number(a)).pay(b, Number(c)));
  else if (name === "visitor") out.push(new FeeDesk(school.book()).pay(a, Number(b)));
  else if (name === "taken") out.push(school.feeDesk(Number(a)).taken());
  else if (name === "owing") out.push(school.report().owing().join(" ") || "-");
  else if (name === "total") out.push(school.report().totalDue());
  else out.push(school.transfer(a, schools.get(b)));
}

console.log(out.join("\n"));
