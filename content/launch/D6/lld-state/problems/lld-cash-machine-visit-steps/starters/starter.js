// A bank has: accepts(card), check(card, pin), block(card), take(card, amount)
class Bank {
  accepts(card) {
    throw new Error("write accepts in your class");
  }

  check(card, pin) {
    throw new Error("write check in your class");
  }

  block(card) {
    throw new Error("write block in your class");
  }

  take(card, amount) {
    throw new Error("write take in your class");
  }
}

class CashMachine {
  constructor(bank, cash) {} // TODO: the machine, and a class for each state
  fill(amount) {
    return "";
  }

  insert(card) {
    return "";
  }

  pin(code) {
    return "";
  }

  amount(rupees) {
    return "";
  }

  cancel() {
    return "";
  }

  state() {
    return "";
  }
}

// ---- The program around your classes. ----
class CityBank extends Bank {
  constructor() {
    super();
    this.pins = new Map();
    this.balance = new Map();
    this.blocked = new Set();
    this.calls = [];
  }

  openCard(card, pin, money) {
    this.pins.set(card, pin);
    this.balance.set(card, money);
    this.blocked.delete(card);
  }

  accepts(card) {
    this.calls.push("accepts:" + card);
    return this.pins.has(card) && !this.blocked.has(card);
  }

  check(card, pin) {
    this.calls.push("check:" + card);
    return this.pins.get(card) === pin;
  }

  block(card) {
    this.calls.push("block:" + card);
    this.blocked.add(card);
  }

  take(card, amount) {
    this.calls.push(`take:${card}:${amount}`);
    if (this.balance.get(card) < amount) return false;
    this.balance.set(card, this.balance.get(card) - amount);
    return true;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const bank = new CityBank();
const machines = new Map();
const out = [];
for (const row of rows.slice(1)) {
  const [name, who, x, y] = row.trim().split(" ");
  if (name === "card") bank.openCard(who, Number(x), Number(y));
  else if (name === "machine") machines.set(who, new CashMachine(bank, Number(x)));
  else if (name === "calls") {
    out.push(bank.calls.join(" ") || "-");
    bank.calls = [];
  } else out.push(machines.get(who)[name](name === "insert" ? x : Number(x)));
}

console.log(out.join("\n"));
