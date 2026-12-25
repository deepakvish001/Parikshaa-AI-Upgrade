const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

class Kitty {
  constructor() {
    this.index = new Map();
    this.names = [];
    this.balance = [];
    this.carried = [];
    this.bills = [];
  }

  add(name) {
    if (this.index.has(name)) return "ERROR exists";
    this.index.set(name, this.names.length);
    this.names.push(name);
    this.balance.push(0);
    this.carried.push(0);
    return "OK";
  }

  bill(payer, amount, people) {
    const who = people.map((p) => this.index.get(p));
    if (!this.index.has(payer) || who.includes(undefined)) return "ERROR unknown";
    if (new Set(who).size !== who.length) return "ERROR repeat";
    const k = who.length;
    const order = [...who].sort((a, b) => this.carried[a] - this.carried[b] || a - b);
    const extra = order.slice(0, amount % k);
    const shares = who.map((m) => Math.floor(amount / k) + (extra.includes(m) ? 1 : 0));
    const p = this.index.get(payer);
    this.balance[p] += amount;
    who.forEach((m, i) => (this.balance[m] -= shares[i]));
    extra.forEach((m) => this.carried[m]++);
    this.bills.push({ p, amount, who, shares, extra, alive: true });
    return `BILL ${this.bills.length} ${shares.join(" ")}`;
  }

  cancel(id) {
    const b = this.bills[id - 1];
    if (!b || !b.alive) return "ERROR no_bill";
    b.alive = false;
    this.balance[b.p] -= b.amount;
    b.who.forEach((m, i) => (this.balance[m] += b.shares[i]));
    b.extra.forEach((m) => this.carried[m]--);
    return "OK";
  }

  pay(a, b, x) {
    const i = this.index.get(a);
    const j = this.index.get(b);
    if (i === undefined || j === undefined) return "ERROR unknown";
    if (i === j || -this.balance[i] < x || this.balance[j] < x) return "ERROR not_allowed";
    this.balance[i] += x;
    this.balance[j] -= x;
    return "OK";
  }

  balanceOf(name) {
    const i = this.index.get(name);
    return i === undefined ? "ERROR unknown" : String(this.balance[i]);
  }

  top() {
    let worst = 0;
    let who = -1;
    for (let i = 0; i < this.names.length; i++)
      if (this.balance[i] < worst) {
        worst = this.balance[i];
        who = i;
      }
    return who < 0 ? "NONE" : `${this.names[who]} ${-worst}`;
  }
}

let at = 0;
const next = () => data[at++];
const kitty = new Kitty();
const out = [];
for (let q = Number(next()); q > 0; q--) {
  const command = next();
  if (command === "ADD") out.push(kitty.add(next()));
  else if (command === "BILL") {
    const payer = next();
    const amount = Number(next());
    const k = Number(next());
    out.push(kitty.bill(payer, amount, Array.from({ length: k }, next)));
  } else if (command === "CANCEL") out.push(kitty.cancel(Number(next())));
  else if (command === "PAY") {
    const a = next();
    const b = next();
    out.push(kitty.pay(a, b, Number(next())));
  } else if (command === "BALANCE") out.push(kitty.balanceOf(next()));
  else out.push(kitty.top());
}
console.log(out.join("\n"));
