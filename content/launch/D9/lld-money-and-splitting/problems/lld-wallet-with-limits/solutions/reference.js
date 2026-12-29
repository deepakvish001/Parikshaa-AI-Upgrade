class Limit {
  allows(day, amount) {
    throw new Error("write allows in your class");
  }
  spent(day, amount) {
    throw new Error("write spent in your class");
  }
}

class DayLimit extends Limit {
  #most;
  #day = 0;
  #sum = 0;
  constructor(most) {
    super();
    this.#most = most;
  }
  allows(day, amount) {
    return (day === this.#day ? this.#sum : 0) + amount <= this.#most;
  }
  spent(day, amount) {
    if (day !== this.#day) this.#sum = 0;
    this.#day = day;
    this.#sum += amount;
  }
}

// One spending is one unit, whatever the amount.
class CountLimit extends Limit {
  #units;
  constructor(most) {
    super();
    this.#units = new DayLimit(most);
  }
  allows(day, amount) {
    return this.#units.allows(day, 1);
  }
  spent(day, amount) {
    this.#units.spent(day, 1);
  }
}

class Wallet {
  #most;
  #balance = 0;
  #limits = [];
  #entries = [];
  constructor(most) {
    this.#most = most;
  }
  addLimit(limit) {
    this.#limits.push(limit);
  }
  add(day, amount) {
    if (!this.#hasRoom(amount)) return "full";
    this.#move("add", amount, amount);
    return "ok";
  }
  pay(day, amount) {
    const refusal = this.#refusal(day, amount);
    if (refusal) return refusal;
    this.#spend("pay", day, amount);
    return "ok";
  }
  send(day, amount, other) {
    const refusal = this.#refusal(day, amount);
    if (refusal) return refusal;
    if (!other.#hasRoom(amount)) return "full";
    this.#spend("sent", day, amount);
    other.#move("got", amount, amount);
    return "ok";
  }
  balance() {
    return this.#balance;
  }
  statement(count) {
    return this.#entries.slice(-count);
  }
  #hasRoom(amount) {
    return this.#balance + amount <= this.#most;
  }
  #refusal(day, amount) {
    if (amount > this.#balance) return "low";
    return this.#limits.every((limit) => limit.allows(day, amount)) ? "" : "limit";
  }
  #spend(kind, day, amount) {
    this.#move(kind, amount, -amount);
    for (const limit of this.#limits) limit.spent(day, amount);
  }
  #move(kind, amount, change) {
    this.#balance += change;
    this.#entries.push(`${kind}:${amount}:${this.#balance}`);
  }
}

// ---- The program around your classes. ----
class Guard extends Limit {
  calls = 0;
  sum = 0;
  constructor(top) {
    super();
    this.top = top;
  }
  allows(day, amount) {
    return amount <= this.top;
  }
  spent(day, amount) {
    this.calls++;
    this.sum += amount;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const wallets = new Map();
const limits = new Map();
for (const row of rows.slice(1)) {
  const [name, who, a, b, c] = row.trim().split(" ");
  const w = wallets.get(who);
  if (name === "wallet") wallets.set(who, new Wallet(Number(a)));
  else if (name === "daily") limits.set(who, new DayLimit(Number(a)));
  else if (name === "times") limits.set(who, new CountLimit(Number(a)));
  else if (name === "guard") limits.set(who, new Guard(Number(a)));
  else if (name === "limit") w.addLimit(limits.get(a));
  else if (name === "add") out.push(w.add(Number(a), Number(b)));
  else if (name === "pay") out.push(w.pay(Number(a), Number(b)));
  else if (name === "send") out.push(w.send(Number(a), Number(b), wallets.get(c)));
  else if (name === "balance") out.push(w.balance());
  else if (name === "statement") {
    const entries = w.statement(Number(a));
    out.push(entries.join(" ") || "-");
    entries.length = 0;
  } else out.push(`${limits.get(who).calls} ${limits.get(who).sum}`);
}
console.log(out.join("\n"));
