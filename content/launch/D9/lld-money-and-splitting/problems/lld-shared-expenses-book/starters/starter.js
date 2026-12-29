class Split {
  shares(total, count) {
    throw new Error("write shares in your class");
  }
}

class EqualSplit extends Split {
  shares(total, count) {
    return []; // TODO
  }
}

class ExactSplit extends Split {
  constructor(amounts) {
    super();
  }

  shares(total, count) {
    return [];
  }
}

class PercentSplit extends Split {
  constructor(percents) {
    super();
  }

  shares(total, count) {
    return [];
  }
}

class ExpenseBook {
  addMember(name) {
    return false;
  }

  addExpense(payer, amount, names, split) {
    return false;
  }

  balance(name) {
    return 0;
  }

  owes(from, to) {
    return 0;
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
