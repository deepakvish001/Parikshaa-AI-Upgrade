class Limit {
  allows(day, amount) {
    throw new Error("write allows in your class");
  }

  spent(day, amount) {
    throw new Error("write spent in your class");
  }
}

class DayLimit extends Limit {
  constructor(most) {
    super(); // TODO
  }

  allows(day, amount) {
    return false;
  }

  spent(day, amount) {}
}

class CountLimit extends Limit {
  constructor(most) {
    super();
  }

  allows(day, amount) {
    return false;
  }

  spent(day, amount) {}
}

class Wallet {
  constructor(most) {}
  addLimit(limit) {}
  add(day, amount) {
    return "";
  }

  pay(day, amount) {
    return "";
  }

  send(day, amount, other) {
    return "";
  }

  balance() {
    return 0;
  }

  statement(count) {
    return [];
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
