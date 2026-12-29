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
    return Parsed.bad("columns"); // TODO
  }
}

class LimitCheck extends Check {
  constructor(most) {
    super();
  }

  problem(expense) {
    return "";
  }
}

class LineReport extends Report {
  saved(row, expense) {}
  failed(row, stage, why) {}
  lines() {
    return [];
  }

  summary() {
    return "";
  }
}

class Importer {
  #store;
  #report;
  constructor(parser, check, store, report) {
    this.#store = store;
    this.#report = report;
  }

  // The old run: everything in one loop, and one word for every mistake.
  run(rows) {
    let done = 0;
    rows.forEach((row, i) => {
      const [day, category, amount] = row.split(" ");
      const expense = new Expense(Number(day), category, Number(amount));
      if (expense.day <= 31 && expense.amount <= 1000) {
        this.#store.save(expense);
        this.#report.saved(i + 1, expense);
        done++;
      } else {
        this.#report.failed(i + 1, "row", "bad");
      }
    });

    return done;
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
