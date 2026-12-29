class Rates {
  rateOn(currency, day) {
    throw new Error("write rateOn in your class");
  }
}

class RateTable extends Rates {
  #rates = new Map(); // currency -> Map of first day to rate
  setRate(currency, day, rate) {
    if (!this.#rates.has(currency)) this.#rates.set(currency, new Map());
    this.#rates.get(currency).set(day, rate);
  }
  rateOn(currency, day) {
    if (currency === "inr") return 1;
    let first = 0;
    let answer = 0;
    for (const [from, rate] of this.#rates.get(currency) ?? []) {
      if (from <= day && from > first) [first, answer] = [from, rate];
    }
    return answer;
  }
}

class Expense {
  #payer;
  #sharers;
  #amounts = [];
  constructor(day, payer, amount, currency, sharers) {
    this.#payer = payer;
    this.currency = currency;
    this.removed = false;
    this.change(day, amount, sharers);
  }
  change(day, amount, sharers) {
    this.day = day;
    this.#amounts.push(amount);
    this.#sharers = [...sharers];
  }
  remove() {
    this.removed = true;
    this.#amounts.push(0);
  }
  amounts() {
    return [...this.#amounts];
  }
  split(rate, balance) {
    const value = this.#amounts[this.#amounts.length - 1] * rate;
    const n = this.#sharers.length;
    balance.set(this.#payer, balance.get(this.#payer) + value);
    this.#sharers.forEach((person, i) => {
      balance.set(person, balance.get(person) - Math.floor(value / n) - (i < value % n ? 1 : 0));
    });
  }
}

class ExpenseBook {
  #people;
  #rates;
  #expenses = new Map();
  constructor(people, rates) {
    this.#people = [...people];
    this.#rates = rates;
  }
  #open(id) {
    const expense = this.#expenses.get(id);
    return expense === undefined || expense.removed ? null : expense;
  }
  add(id, day, payer, amount, currency, sharers) {
    if (this.#expenses.has(id) || this.#rates.rateOn(currency, day) === 0) return false;
    this.#expenses.set(id, new Expense(day, payer, amount, currency, sharers));
    return true;
  }
  edit(id, day, amount, sharers) {
    const expense = this.#open(id);
    if (expense === null || this.#rates.rateOn(expense.currency, day) === 0) return false;
    expense.change(day, amount, sharers);
    return true;
  }
  remove(id) {
    const expense = this.#open(id);
    if (expense === null) return false;
    expense.remove();
    return true;
  }
  balances(day) {
    const balance = new Map(this.#people.map((person) => [person, 0]));
    for (const e of this.#expenses.values()) {
      if (!e.removed && e.day <= day) e.split(this.#rates.rateOn(e.currency, e.day), balance);
    }
    return this.#people.map((person) => balance.get(person));
  }
  history(id) {
    return this.#expenses.has(id) ? this.#expenses.get(id).amounts() : [];
  }
}

// ---- The program around your classes. ----
class FeeRates extends Rates {
  constructor(inner) {
    super();
    this.inner = inner;
  }
  rateOn(currency, day) {
    const rate = this.inner.rateOn(currency, day);
    return rate === 0 || currency === "inr" ? rate : rate + 1;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
let table = null;
let book = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "book") {
    table = new RateTable();
    book = new ExpenseBook(a.slice(2), a[0] === "plain" ? table : new FeeRates(table));
  } else if (name === "rate") table.setRate(a[0], Number(a[1]), Number(a[2]));
  else if (name === "balances") out.push(book.balances(Number(a[0])).join(" "));
  else if (name === "history") out.push(book.history(a[0]).join(" ") || "-");
  else {
    const names = a.slice(name === "add" ? 6 : 4);
    let done;
    if (name === "add") done = book.add(a[0], Number(a[1]), a[2], Number(a[3]), a[4], names);
    else if (name === "edit") done = book.edit(a[0], Number(a[1]), Number(a[2]), names);
    else done = book.remove(a[0]);
    names.reverse();
    out.push(done ? "yes" : "no");
  }
}
console.log(out.join("\n"));
