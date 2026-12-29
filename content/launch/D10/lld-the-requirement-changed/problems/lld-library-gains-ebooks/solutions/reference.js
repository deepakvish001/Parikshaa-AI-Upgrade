class Loan {
  due() {
    throw new Error("write due in your class");
  }
  isOpen(day) {
    throw new Error("write isOpen in your class");
  }
  giveBack(day) {
    throw new Error("write giveBack in your class");
  }
}

class Item {
  title() {
    throw new Error("write title in your class");
  }
  lend(day) {
    throw new Error("write lend in your class");
  }
}

class PaperLoan extends Loan {
  #due;
  #back = false;
  constructor(due) {
    super();
    this.#due = due;
  }
  due() {
    return this.#due;
  }
  isOpen(day) {
    return !this.#back;
  }
  giveBack(day) {
    this.#back = true;
    return 2 * Math.max(0, day - this.#due);
  }
}

class EbookLoan extends Loan {
  #due;
  #back = false;
  constructor(due) {
    super();
    this.#due = due;
  }
  due() {
    return this.#due;
  }
  isOpen(day) {
    return !this.#back && day <= this.#due;
  }
  giveBack(day) {
    this.#back = true;
    return 0;
  }
}

class PaperBook extends Item {
  #title;
  #copies;
  #out = [];
  constructor(title, copies) {
    super();
    this.#title = title;
    this.#copies = copies;
  }
  title() {
    return this.#title;
  }
  lend(day) {
    this.#out = this.#out.filter((loan) => loan.isOpen(day));
    if (this.#out.length >= this.#copies) return null;
    const loan = new PaperLoan(day + 14);
    this.#out.push(loan);
    return loan;
  }
}

class Ebook extends Item {
  #title;
  #seats;
  #left;
  #readers = [];
  constructor(title, seats, total) {
    super();
    this.#title = title;
    this.#seats = seats;
    this.#left = total;
  }
  title() {
    return this.#title;
  }
  lend(day) {
    this.#readers = this.#readers.filter((loan) => loan.isOpen(day));
    if (this.#readers.length >= this.#seats || this.#left === 0) return null;
    this.#left -= 1;
    const loan = new EbookLoan(day + 7);
    this.#readers.push(loan);
    return loan;
  }
}

class Library {
  #limit;
  #items = new Map();
  #held = new Map(); // member -> [{ title, loan }]
  constructor(limit) {
    this.#limit = limit;
  }
  addItem(item) {
    if (this.#items.has(item.title())) return false;
    this.#items.set(item.title(), item);
    return true;
  }
  #open(member, day) {
    const mine = (this.#held.get(member) ?? []).filter(({ loan }) => loan.isOpen(day));
    this.#held.set(member, mine);
    return mine;
  }
  lend(member, title, day) {
    if (!this.#items.has(title)) return "unknown";
    const mine = this.#open(member, day);
    if (mine.some((h) => h.title === title)) return "has";
    if (mine.length >= this.#limit) return "limit";
    if (mine.some((h) => h.loan.due() < day)) return "late";
    const loan = this.#items.get(title).lend(day);
    if (loan === null) return "none";
    mine.push({ title, loan });
    return "ok";
  }
  giveBack(member, title, day) {
    const held = this.#open(member, day).find((h) => h.title === title);
    return held === undefined ? -1 : held.loan.giveBack(day);
  }
  loans(member, day) {
    return this.#open(member, day).map((h) => `${h.title}:${h.loan.due()}`);
  }
}

// ---- The program around your classes. ----
class GameLoan extends Loan {
  constructor(due) {
    super();
    this.last = due;
    this.out = true;
  }
  due() {
    return this.last;
  }
  isOpen() {
    return this.out;
  }
  giveBack(day) {
    this.out = false;
    return day > this.last ? 10 : 0;
  }
}

class BoardGame extends Item {
  constructor(title) {
    super();
    this.name = title;
    this.loan = null;
  }
  title() {
    return this.name;
  }
  lend(day) {
    if (this.loan !== null && this.loan.out) return null;
    this.loan = new GameLoan(day + 3);
    return this.loan;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let library = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "library") library = new Library(Number(a[0]));
  else if (name === "lend") out.push(library.lend(a[0], a[1], Number(a[2])));
  else if (name === "back") out.push(library.giveBack(a[0], a[1], Number(a[2])));
  else if (name === "loans") out.push(library.loans(a[0], Number(a[1])).join(" ") || "-");
  else {
    let item = null;
    if (name === "paper") item = new PaperBook(a[0], Number(a[1]));
    else if (name === "ebook") item = new Ebook(a[0], Number(a[1]), Number(a[2]));
    else item = new BoardGame(a[0]);
    out.push(library.addItem(item) ? "yes" : "no");
  }
}
console.log(out.join("\n"));
