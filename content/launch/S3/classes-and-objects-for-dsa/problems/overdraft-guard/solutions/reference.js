// Balances reach at most 4 * 10^13, below Number.MAX_SAFE_INTEGER (2^53 - 1), so plain numbers are exact.
class Account {
  #balance = 0; // a private field: only the methods can touch it
  deposit(x) {
    this.#balance += x;
  }
  withdraw(x) {
    if (x > this.#balance) return false;
    this.#balance -= x;
    return true;
  }
  get balance() {
    return this.#balance;
  }
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const accounts = Array.from({ length: n + 1 }, () => new Account());
let rejected = 0;
for (let j = 0; j < q; j++) {
  const op = data[2 + 3 * j];
  const a = accounts[Number(data[3 + 3 * j])];
  const x = Number(data[4 + 3 * j]);
  if (op === "dep") a.deposit(x);
  else if (!a.withdraw(x)) rejected++;
}
const line = [];
for (let i = 1; i <= n; i++) line.push(accounts[i].balance);
process.stdout.write(line.join(" ") + "\n" + rejected + "\n");
