class ChangeMaker {
  // coins is a Map from value to number of coins
  pick(amount, coins) {
    throw new Error("write pick in your class");
  }
}

class LargestFirst extends ChangeMaker {
  pick(amount, coins) {
    const picked = [];
    for (const value of [...coins.keys()].sort((a, b) => b - a)) {
      const take = Math.min(coins.get(value), Math.floor(amount / value));
      for (let i = 0; i < take; i++) picked.push(value);
      amount -= value * take;
    }
    return amount === 0 ? picked : [];
  }
}

const COINS = [1, 2, 5, 10, 20];

class SnackMachine {
  #changeMaker;
  #slots = new Map();
  #own = new Map(COINS.map((value) => [value, 0]));
  #inserted = [];
  #tray = [];
  #service = false;
  constructor(changeMaker) {
    this.#changeMaker = changeMaker;
  }
  openService() {
    if (this.#service || this.#inserted.length > 0) return false;
    this.#service = true;
    return true;
  }
  closeService() {
    const wasOpen = this.#service;
    this.#service = false;
    return wasOpen;
  }
  load(slot, price, count) {
    if (!this.#service) return false;
    const old = this.#slots.get(slot);
    this.#slots.set(slot, { price, count: count + (old ? old.count : 0) });
    return true;
  }
  addCoins(value, count) {
    if (!this.#service || !COINS.includes(value)) return false;
    this.#own.set(value, this.#own.get(value) + count);
    return true;
  }
  insert(value) {
    if (this.#service || !COINS.includes(value)) return false;
    this.#inserted.push(value);
    return true;
  }
  credit() {
    return this.#inserted.reduce((sum, value) => sum + value, 0);
  }
  buy(slot) {
    if (this.#service) return "service";
    const s = this.#slots.get(slot);
    if (!s) return "unknown";
    if (s.count === 0) return "sold_out";
    const change = this.credit() - s.price;
    if (change < 0) return "short";
    const pool = new Map(this.#own);
    for (const value of this.#inserted) pool.set(value, pool.get(value) + 1);
    let picked = [];
    if (change > 0) {
      picked = this.#changeMaker.pick(change, new Map(pool));
      if (picked.length === 0) return "no_change";
    }
    for (const value of picked) pool.set(value, pool.get(value) - 1);
    this.#own = pool;
    this.#inserted = [];
    this.#tray.push(...picked);
    s.count--;
    return "ok";
  }
  cancel() {
    const back = this.credit();
    this.#tray.push(...this.#inserted);
    this.#inserted = [];
    return back;
  }
  takeTray() {
    const coins = this.#tray;
    this.#tray = [];
    return coins;
  }
  cash() {
    let sum = 0;
    for (const [value, count] of this.#own) sum += value * count;
    return sum;
  }
}

// ---- The program around your classes. ----
class SmallestFirst extends ChangeMaker {
  pick(amount, coins) {
    const picked = [];
    for (const value of [...coins.keys()].sort((a, b) => a - b)) {
      while (coins.get(value) > 0 && value <= amount) {
        coins.set(value, coins.get(value) - 1);
        amount -= value;
        picked.push(value);
      }
    }
    return amount === 0 ? picked : [];
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const machines = new Map();
const word = (b) => (b ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, m, a, b, c] = row.trim().split(" ");
  if (name === "new") {
    machines.set(m, new SnackMachine(a === "largest" ? new LargestFirst() : new SmallestFirst()));
    continue;
  }
  const machine = machines.get(m);
  if (name === "open") out.push(word(machine.openService()));
  else if (name === "close") out.push(word(machine.closeService()));
  else if (name === "load") out.push(word(machine.load(a, Number(b), Number(c))));
  else if (name === "coins") out.push(word(machine.addCoins(Number(a), Number(b))));
  else if (name === "insert") out.push(word(machine.insert(Number(a))));
  else if (name === "buy") out.push(machine.buy(a));
  else if (name === "cancel") out.push(machine.cancel());
  else if (name === "take") out.push(machine.takeTray().join(" ") || "-");
  else out.push(name === "credit" ? machine.credit() : machine.cash());
}
console.log(out.join("\n"));
