class Ledger {
  #owner;
  #balance = 0;
  #lines = [];
  constructor(owner) {
    this.#owner = owner;
  }
  owner() {
    return this.#owner;
  }
  earn(amount, note) {
    this.#balance += amount;
    this.#lines.push(`+${amount} ${note} ${this.#balance}`);
  }
  spend(amount, note) {
    if (amount > this.#balance) return false;
    this.#balance -= amount;
    this.#lines.push(`-${amount} ${note} ${this.#balance}`);
    return true;
  }
  sendTo(other, amount) {
    if (other === this || !this.spend(amount, `to_${other.owner()}`)) return false;
    other.earn(amount, `from_${this.#owner}`);
    return true;
  }
  balance() {
    return this.#balance;
  }
  history() {
    return [...this.#lines];
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const ledgers = new Map();
const labels = new Map();
for (const row of rows.slice(1)) {
  const [command, id, a, b] = row.trim().split(" ");
  const ledger = ledgers.get(id);
  if (command === "open") ledgers.set(id, new Ledger(a));
  else if (command === "earn") ledger.earn(Number(a), b);
  else if (command === "spend") out.push(ledger.spend(Number(a), b) ? "ok" : "refused");
  else if (command === "send") out.push(ledger.sendTo(ledgers.get(a), Number(b)) ? "ok" : "refused");
  else if (command === "balance") out.push(ledger.balance());
  else if (command === "history") {
    const lines = ledger.history();
    out.push(lines.join(", ") || "-");
    lines.length = 0;
  } else if (command === "label") labels.set(ledger, a);
  else out.push(labels.has(ledger) ? labels.get(ledger) : "-");
}
console.log(out.join("\n"));
