class Payment {
  constructor(payer, receiver, amount) {
    this.payer = payer;
    this.receiver = receiver;
    this.amount = amount;
  }
}

class Planner {
  // balances is a Map of names to numbers
  plan(balances) {
    throw new Error("write plan in your class");
  }
}

class FewPayments extends Planner {
  plan(balances) {
    return []; // TODO
  }
}

class Group {
  constructor(planner) {}
  join(name) {
    return false;
  }

  spend(payer, amount, names) {
    return false;
  }

  pay(payer, receiver, amount) {
    return false;
  }

  leave(name) {
    return false;
  }

  balance(name) {
    return 0;
  }

  usePlanner(planner) {}
  suggest() {
    return [];
  }

  settle() {
    return [];
  }
}

// ---- The program around your classes. ----
class FirstCollects extends Planner {
  plan(balances) {
    const [first, ...others] = [...balances.keys()].sort();
    const out = [];
    for (const n of others) if (balances.get(n) < 0) out.push(new Payment(n, first, -balances.get(n)));
    for (const n of others) if (balances.get(n) > 0) out.push(new Payment(first, n, balances.get(n)));
    balances.clear();
    return out;
  }
}

const show = (payments) => payments.map((p) => `${p.payer}>${p.receiver}:${p.amount}`).join(" ") || "-";
const word = (done) => (done ? "ok" : "no");
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const groups = new Map();
let group = null;
for (const row of rows.slice(1)) {
  const [name, ...a] = row.trim().split(" ");
  if (name === "group") {
    if (!groups.has(a[0])) groups.set(a[0], new Group(new FewPayments()));
    group = groups.get(a[0]);
  } else if (name === "plan") group.usePlanner(a[0] === "few" ? new FewPayments() : new FirstCollects());
  else if (name === "balance") out.push(group.balance(a[0]));
  else if (name === "suggest") out.push(show(group.suggest()));
  else if (name === "settle") out.push(show(group.settle()));
  else if (name === "join") out.push(word(group.join(a[0])));
  else if (name === "leave") out.push(word(group.leave(a[0])));
  else if (name === "pay") out.push(word(group.pay(a[0], a[1], Number(a[2]))));
  else out.push(word(group.spend(a[0], Number(a[1]), a.slice(3))));
}

console.log(out.join("\n"));
