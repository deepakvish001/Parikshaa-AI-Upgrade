class Expense {
  constructor(day, category, amount) {
    this.day = day;
    this.category = category;
    this.amount = amount;
  }
}

class Parsed {
  // error is "" when expense is there.
  constructor(expense, error) {
    this.expense = expense;
    this.error = error;
  }
  static good(expense) {
    return new Parsed(expense, "");
  }
  static bad(error) {
    return new Parsed(null, error);
  }
}

class Check {
  problem(expense) {
    throw new Error("write problem in your class");
  }
}

class ExpenseStore {
  save(expense) {
    throw new Error("write save in your class");
  }
}

class Report {
  saved(row, expense) {
    throw new Error("write saved in your class");
  }
  failed(row, stage, why) {
    throw new Error("write failed in your class");
  }
}

class RowParser {
  parse(row) {
    const words = row.split(" ");
    if (words.length !== 3) return Parsed.bad("columns");
    const [day, category, amount] = words;
    if (![day, amount].every((word) => /^[0-9]+$/.test(word))) return Parsed.bad("number");
    return Parsed.good(new Expense(Number(day), category, Number(amount)));
  }
}

class LimitCheck extends Check {
  #most;
  constructor(most) {
    super();
    this.#most = most;
  }
  problem(expense) {
    if (expense.day < 1 || expense.day > 31) return "day";
    return expense.amount < 1 || expense.amount > this.#most ? "amount" : "";
  }
}

class LineReport extends Report {
  #lines = [];
  #counts = { saved: 0, parse: 0, check: 0, save: 0 };
  saved(row, expense) {
    this.#counts.saved++;
  }
  failed(row, stage, why) {
    this.#counts[stage]++;
    this.#lines.push(`${row} ${stage} ${why}`);
  }
  lines() {
    return [...this.#lines];
  }
  summary() {
    return ["saved", "parse", "check", "save"].map((name) => `${name} ${this.#counts[name]}`).join(" ");
  }
}

class Importer {
  #parser;
  #check;
  #store;
  #report;
  constructor(parser, check, store, report) {
    this.#parser = parser;
    this.#check = check;
    this.#store = store;
    this.#report = report;
  }
  run(rows) {
    return rows.filter((row, i) => this.#take(i + 1, row)).length;
  }
  #take(number, row) {
    const { expense, error } = this.#parser.parse(row);
    if (error !== "") return this.#refuse(number, "parse", error);
    const problem = this.#check.problem(expense);
    if (problem !== "") return this.#refuse(number, "check", problem);
    if (!this.#store.save(expense)) return this.#refuse(number, "save", "refused");
    this.#report.saved(number, expense);
    return true;
  }
  #refuse(number, stage, why) {
    this.#report.failed(number, stage, why);
    return false;
  }
}

// ---- The program around your classes. ----
class BanCheck extends Check {
  constructor(category) {
    super();
    this.category = category;
  }
  problem(expense) {
    return expense.category === this.category ? "banned" : "";
  }
}

class RoomStore extends ExpenseStore {
  constructor(room) {
    super();
    this.room = room;
  }
  save(expense) {
    if (this.room === 0) return false;
    this.room--;
    return true;
  }
}

class SumReport extends Report {
  rupees = 0;
  bad = 0;
  saved(row, expense) {
    this.rupees += expense.amount;
  }
  failed(row, stage, why) {
    this.bad++;
  }
}

const input = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let check = new LimitCheck(1000);
let store = new RoomStore(100);
let rows = [];
for (const line of input.slice(1)) {
  const [name, ...words] = line.trim().split(" ");
  const rest = words.join(" ");
  if (name === "row") rows.push(rest);
  else if (name === "most") check = new LimitCheck(Number(rest));
  else if (name === "ban") check = new BanCheck(rest);
  else if (name === "room") store = new RoomStore(Number(rest));
  else {
    const report = name === "run" ? new LineReport() : new SumReport();
    const done = new Importer(new RowParser(), check, store, report).run(rows);
    rows = [];
    if (name === "run") out.push(...report.lines(), report.summary());
    else out.push(`${done} ${report.rupees} ${report.bad}`);
  }
}
console.log(out.join("\n"));
