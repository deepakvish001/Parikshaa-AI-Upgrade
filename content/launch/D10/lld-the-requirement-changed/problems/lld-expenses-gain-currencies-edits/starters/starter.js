class Rates {
  rateOn(currency, day) {
    throw new Error("write rateOn in your class");
  }
}

class RateTable extends Rates {
  setRate(currency, day, rate) {} // TODO: new, the rates from a day on
  rateOn(currency, day) {
    return 1;
  }
}

// Today: every expense is in rupees, and nothing is ever corrected.
class ExpenseBook {
  constructor(people, rates) {
    this.people = people;
    this.rates = rates; // new: not used yet
    this.balance = new Map();
    for (const person of people) this.balance.set(person, 0);
    this.ids = new Set();
  }

  add(id, day, payer, amount, currency, sharers) {
    if (this.ids.has(id)) return false;
    this.ids.add(id);
    this.balance.set(payer, this.balance.get(payer) + amount);
    const share = Math.floor(amount / sharers.length);
    const extra = amount % sharers.length;
    for (let i = 0; i < sharers.length; i++) {
      const part = i < extra ? share + 1 : share;
      this.balance.set(sharers[i], this.balance.get(sharers[i]) - part);
    }

    return true;
  }

  balances(day) {
    return this.people.map((person) => this.balance.get(person));
  }

  // new
  edit(id, day, amount, sharers) {
    return false;
  }

  remove(id) {
    return false;
  }

  history(id) {
    return [];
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
