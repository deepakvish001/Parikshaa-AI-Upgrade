class FinePolicy {
  fine(daysLate) {
    throw new Error("write fine in your class");
  }
}

class DailyFine extends FinePolicy {
  #perDay;
  #cap;
  constructor(perDay, cap) {
    super();
    this.#perDay = perDay;
    this.#cap = cap;
  }
  fine(daysLate) {
    return Math.min(this.#cap, this.#perDay * daysLate);
  }
}

class Title {
  #shelf = 0;
  #kept = [];
  #line = [];
  arrive() {
    if (this.#line.length) this.#kept.push(this.#line.shift());
    else this.#shelf++;
  }
  giveTo(member) {
    if (this.#take(this.#kept, member)) return true;
    if (this.#shelf === 0) return false;
    this.#shelf--;
    return true;
  }
  join(member) {
    if (this.#shelf > 0 || this.#kept.includes(member) || this.#line.includes(member)) return 0;
    return this.#line.push(member);
  }
  leave(member) {
    if (!this.#take(this.#kept, member)) return this.#take(this.#line, member);
    this.arrive();
    return true;
  }
  waiting() {
    return [...this.#line];
  }
  kept() {
    return [...this.#kept];
  }
  #take(list, member) {
    const i = list.indexOf(member);
    if (i >= 0) list.splice(i, 1);
    return i >= 0;
  }
}

class Library {
  #policy;
  #loanDays;
  #limit;
  #titles = new Map();
  #loans = new Map();
  #debts = new Map();
  constructor(policy, loanDays, limit) {
    this.#policy = policy;
    this.#loanDays = loanDays;
    this.#limit = limit;
  }
  #loansOf(member) {
    if (!this.#loans.has(member)) this.#loans.set(member, new Map());
    return this.#loans.get(member);
  }
  #debtOf(member) {
    return this.#debts.get(member) ?? 0;
  }
  addCopies(title, count) {
    if (!this.#titles.has(title)) this.#titles.set(title, new Title());
    for (let i = 0; i < count; i++) this.#titles.get(title).arrive();
  }
  borrow(member, title, day) {
    const mine = this.#loansOf(member);
    if (!this.#titles.has(title)) return "unknown";
    if (mine.has(title)) return "has";
    if (this.#debtOf(member) > 0) return "owes";
    if (mine.size >= this.#limit) return "limit";
    if (!this.#titles.get(title).giveTo(member)) return "none";
    mine.set(title, day + this.#loanDays);
    return "ok";
  }
  hold(member, title) {
    if (!this.#titles.has(title) || this.#loansOf(member).has(title)) return 0;
    return this.#titles.get(title).join(member);
  }
  giveBack(member, title, day) {
    const mine = this.#loansOf(member);
    if (!mine.has(title)) return -1;
    const late = day - mine.get(title);
    mine.delete(title);
    this.#titles.get(title).arrive();
    const fine = late > 0 ? this.#policy.fine(late) : 0;
    this.#debts.set(member, this.#debtOf(member) + fine);
    return fine;
  }
  dropHold(member, title) {
    return this.#titles.has(title) && this.#titles.get(title).leave(member);
  }
  pay(member, amount) {
    this.#debts.set(member, Math.max(0, this.#debtOf(member) - amount));
    return this.#debtOf(member);
  }
  waiting(title) {
    return this.#titles.get(title)?.waiting() ?? [];
  }
  kept(title) {
    return this.#titles.get(title)?.kept() ?? [];
  }
}

// ---- The program around your classes. ----
class LumpFine extends FinePolicy {
  constructor(amount) {
    super();
    this.amount = amount;
  }
  fine(daysLate) {
    return this.amount;
  }
}

const show = (members) => members.splice(0).join(" ") || "-";
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const libraries = new Map();
for (const row of rows.slice(1)) {
  const [name, key, ...w] = row.trim().split(" ");
  const lib = libraries.get(key);
  if (name === "open") {
    const [x, y] = w.slice(3).map(Number);
    libraries.set(key, new Library(w[2] === "daily" ? new DailyFine(x, y) : new LumpFine(x), +w[0], +w[1]));
  } else if (name === "copies") lib.addCopies(w[0], +w[1]);
  else if (name === "borrow") out.push(lib.borrow(w[0], w[1], +w[2]));
  else if (name === "back") out.push(lib.giveBack(w[0], w[1], +w[2]));
  else if (name === "hold") out.push(lib.hold(w[0], w[1]));
  else if (name === "drop") out.push(lib.dropHold(w[0], w[1]) ? "yes" : "no");
  else if (name === "pay") out.push(lib.pay(w[0], +w[1]));
  else out.push(show(name === "line" ? lib.waiting(w[0]) : lib.kept(w[0])));
}
console.log(out.join("\n"));
