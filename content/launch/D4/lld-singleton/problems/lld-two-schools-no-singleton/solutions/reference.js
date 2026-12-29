class Book {
  #dues = new Map();
  #lastRoll = 0;
  #lastReceipt = 0;
  enrol(name, fee) {
    if (this.has(name)) return 0;
    this.#dues.set(name, fee);
    this.#lastRoll += 1;
    return this.#lastRoll;
  }
  has(name) {
    return this.#dues.has(name);
  }
  remove(name) {
    this.#dues.delete(name);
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
  #book;
  #fee;
  constructor(book, fee) {
    this.#book = book;
    this.#fee = fee;
  }
  admit(name) {
    return this.#book.enrol(name, this.#fee);
  }
}

class FeeDesk {
  #book;
  #taken = 0;
  constructor(book) {
    this.#book = book;
  }
  pay(name, amount) {
    if (amount > this.#book.due(name)) return 0;
    this.#book.lowerDue(name, amount);
    this.#taken += amount;
    return this.#book.nextReceipt();
  }
  taken() {
    return this.#taken;
  }
}

class Report {
  #book;
  constructor(book) {
    this.#book = book;
  }
  owing() {
    return this.#book.owing();
  }
  totalDue() {
    return this.owing().reduce((sum, name) => sum + this.#book.due(name), 0);
  }
}

class School {
  #book = new Book();
  #report = new Report(this.#book);
  #desks = new Map();
  #admissions;
  constructor(fee) {
    this.#admissions = new Admissions(this.#book, fee);
  }
  book() {
    return this.#book;
  }
  admissions() {
    return this.#admissions;
  }
  feeDesk(number) {
    if (!this.#desks.has(number)) this.#desks.set(number, new FeeDesk(this.#book));
    return this.#desks.get(number);
  }
  report() {
    return this.#report;
  }
  transfer(name, other) {
    if (!this.#book.has(name) || this.#book.due(name) > 0 || other.book().has(name)) return 0;
    this.#book.remove(name);
    return other.admissions().admit(name);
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
