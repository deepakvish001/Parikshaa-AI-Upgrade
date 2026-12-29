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
    const left = [...balances.keys()].sort().map((name) => ({ name, sum: balances.get(name) }));
    const payments = [];
    while (left.some((x) => x.sum !== 0)) {
      const [payer, receiver] = this.#nextPair(left);
      const amount = Math.min(-payer.sum, receiver.sum);
      payer.sum += amount;
      receiver.sum -= amount;
      payments.push(new Payment(payer.name, receiver.name, amount));
    }
    return payments;
  }
  #nextPair(left) {
    const payers = left.filter((x) => x.sum < 0);
    const receivers = left.filter((x) => x.sum > 0);
    for (const payer of payers) {
      const same = receivers.find((x) => x.sum + payer.sum === 0);
      if (same) return [payer, same];
    }
    return [
      payers.reduce((best, x) => (x.sum < best.sum ? x : best)),
      receivers.reduce((best, x) => (x.sum > best.sum ? x : best)),
    ];
  }
}

class Group {
  #planner;
  #balances = new Map();
  constructor(planner) {
    this.#planner = planner;
  }
  join(name) {
    if (this.#balances.has(name)) return false;
    this.#balances.set(name, 0);
    return true;
  }
  spend(payer, amount, names) {
    if (!this.#balances.has(payer) || new Set(names).size < names.length) return false;
    if (names.some((name) => !this.#balances.has(name))) return false;
    const share = Math.floor(amount / names.length);
    const extra = amount % names.length;
    this.#add(payer, amount);
    names.forEach((name, i) => this.#add(name, -share - (i < extra ? 1 : 0)));
    return true;
  }
  pay(payer, receiver, amount) {
    if (payer === receiver || !this.#balances.has(payer) || !this.#balances.has(receiver)) return false;
    this.#add(payer, amount);
    this.#add(receiver, -amount);
    return true;
  }
  leave(name) {
    return this.#balances.get(name) === 0 && this.#balances.delete(name);
  }
  balance(name) {
    return this.#balances.get(name) ?? 0;
  }
  usePlanner(planner) {
    this.#planner = planner;
  }
  suggest() {
    return this.#planner.plan(new Map(this.#balances));
  }
  settle() {
    const payments = this.suggest();
    for (const p of payments) this.pay(p.payer, p.receiver, p.amount);
    return payments;
  }
  #add(name, amount) {
    this.#balances.set(name, this.#balances.get(name) + amount);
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
