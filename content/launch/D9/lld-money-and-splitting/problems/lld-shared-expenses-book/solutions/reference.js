class Split {
  shares(total, count) {
    throw new Error("write shares in your class");
  }
}

const sumOf = (parts) => parts.reduce((sum, part) => sum + part, 0);

// The rupees that rounding left over go to the first people.
function withRest(parts, total) {
  const rest = total - sumOf(parts);
  return parts.map((part, i) => (i < rest ? part + 1 : part));
}

class EqualSplit extends Split {
  shares(total, count) {
    return withRest(Array(count).fill(Math.floor(total / count)), total);
  }
}

class ExactSplit extends Split {
  #amounts;
  constructor(amounts) {
    super();
    this.#amounts = [...amounts];
  }
  shares(total, count) {
    const fits = this.#amounts.length === count && sumOf(this.#amounts) === total;
    return fits ? [...this.#amounts] : [];
  }
}

class PercentSplit extends Split {
  #percents;
  constructor(percents) {
    super();
    this.#percents = [...percents];
  }
  shares(total, count) {
    if (this.#percents.length !== count || sumOf(this.#percents) !== 100) return [];
    return withRest(this.#percents.map((p) => Math.floor((total * p) / 100)), total);
  }
}

class ExpenseBook {
  #balances = new Map();
  #debts = new Map();
  addMember(name) {
    if (this.#balances.has(name)) return false;
    this.#balances.set(name, 0);
    return true;
  }
  addExpense(payer, amount, names, split) {
    if (![payer, ...names].every((name) => this.#balances.has(name))) return false;
    const parts = split.shares(amount, names.length);
    if (parts.length !== names.length || sumOf(parts) !== amount) return false;
    this.#balances.set(payer, this.balance(payer) + amount);
    names.forEach((name, i) => {
      this.#balances.set(name, this.balance(name) - parts[i]);
      this.#debts.set(`${name} ${payer}`, this.#debt(name, payer) + parts[i]);
    });
    return true;
  }
  balance(name) {
    return this.#balances.get(name) ?? 0;
  }
  owes(from, to) {
    return Math.max(0, this.#debt(from, to) - this.#debt(to, from));
  }
  #debt(from, to) {
    return this.#debts.get(`${from} ${to}`) ?? 0;
  }
}

// ---- The program around your classes. ----
class FixedSplit extends Split {
  constructor(each) {
    super();
    this.each = each;
  }
  shares(total, count) {
    return Array(count).fill(this.each);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const splits = new Map();
const given = [];
const people = [];
const refill = (list, items) => {
  list.length = 0;
  list.push(...items);
  return list;
};
let book = new ExpenseBook();
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "new") book = new ExpenseBook();
  else if (name === "member") out.push(book.addMember(a[0]) ? "yes" : "no");
  else if (name === "equal") splits.set(a[0], new EqualSplit());
  else if (name === "fixed") splits.set(a[0], new FixedSplit(Number(a[1])));
  else if (name === "exact") splits.set(a[0], new ExactSplit(refill(given, a.slice(2).map(Number))));
  else if (name === "percent") splits.set(a[0], new PercentSplit(refill(given, a.slice(2).map(Number))));
  else if (name === "spend") out.push(book.addExpense(a[0], Number(a[1]), refill(people, a.slice(4)), splits.get(a[2])) ? "yes" : "no");
  else out.push(name === "balance" ? book.balance(a[0]) : book.owes(a[0], a[1]));
}
console.log(out.join("\n"));
