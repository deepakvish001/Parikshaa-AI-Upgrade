class SavingsAccount {
  #balance;
  #floor;
  constructor(opening, floor) {
    this.#balance = opening;
    this.#floor = floor;
  }
  deposit(amount) {
    if (amount < 1) return false;
    this.#balance += amount;
    return true;
  }
  withdraw(amount) {
    if (amount < 1 || amount > this.available()) return false;
    this.#balance -= amount;
    return true;
  }
  setFloor(newFloor) {
    if (newFloor < 0 || newFloor > this.#balance) return false;
    this.#floor = newFloor;
    return true;
  }
  balance() {
    return this.#balance;
  }
  available() {
    return this.#balance - this.#floor;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const accounts = new Map();
for (const row of rows.slice(1)) {
  const [name, who, ...rest] = row.trim().split(" ");
  const [a, b] = rest.map(Number);
  if (name === "open") {
    accounts.set(who, new SavingsAccount(a, b));
    continue;
  }
  const account = accounts.get(who);
  if (name === "balance") out.push(account.balance());
  else if (name === "available") out.push(account.available());
  else if (name === "deposit") out.push(account.deposit(a) ? "yes" : "no");
  else if (name === "withdraw") out.push(account.withdraw(a) ? "yes" : "no");
  else out.push(account.setFloor(a) ? "yes" : "no");
}
console.log(out.join("\n"));
