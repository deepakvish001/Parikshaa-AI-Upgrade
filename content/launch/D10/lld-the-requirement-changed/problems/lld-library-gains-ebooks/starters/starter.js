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

class PaperBook extends Item {
  constructor(title, copies) {
    super();
    this.name = title;
    this.copies = copies;
  }

  title() {
    return this.name;
  }

  lend(day) {
    return null; // TODO: new, today the library does this
  }
}

class Ebook extends Item {
  constructor(title, seats, total) {
    super();
    this.name = title; // new
  }

  title() {
    return this.name;
  }

  lend(day) {
    return null; // new
  }
}

// Today: every item is a paper book, and the library counts its copies.
class Library {
  constructor(limit) {
    this.limit = limit;
    this.books = new Map();
    this.dueDays = new Map(); // member -> Map of title to due day
  }

  addItem(item) {
    if (this.books.has(item.title()) || !(item instanceof PaperBook)) return false;
    this.books.set(item.title(), item);
    return true;
  }

  lend(member, title, day) {
    if (!this.books.has(title)) return "unknown";
    if (!this.dueDays.has(member)) this.dueDays.set(member, new Map());
    const mine = this.dueDays.get(member);
    if (mine.has(title)) return "has";
    if (mine.size >= this.limit) return "limit";
    for (const due of mine.values()) if (due < day) return "late";
    const book = this.books.get(title);
    if (book.copies === 0) return "none";
    book.copies -= 1;
    mine.set(title, day + 14);
    return "ok";
  }

  giveBack(member, title, day) {
    if (!this.dueDays.has(member) || !this.dueDays.get(member).has(title)) return -1;
    const due = this.dueDays.get(member).get(title);
    this.dueDays.get(member).delete(title);
    this.books.get(title).copies += 1;
    return day > due ? 2 * (day - due) : 0;
  }

  loans(member, day) {
    if (!this.dueDays.has(member)) return [];
    return [...this.dueDays.get(member)].map(([title, due]) => title + ":" + due);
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
