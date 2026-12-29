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

class Step {
  constructor(machine) {
    this.machine = machine;
  }
  fill(amount) {
    return "refused";
  }
  insert(card) {
    return "refused";
  }
  pin(code) {
    return "refused";
  }
  amount(rupees) {
    return "refused";
  }
  cancel() {
    return "refused";
  }
}

class Empty extends Step {
  get name() {
    return "empty";
  }
  fill(amount) {
    this.machine.cash += amount;
    this.machine.endVisit();
    return "ok";
  }
}

class Ready extends Empty {
  get name() {
    return "ready";
  }
  insert(card) {
    if (!this.machine.bank.accepts(card)) return "returned";
    this.machine.step = new NeedPin(this.machine, card);
    return "ok";
  }
}

class Visit extends Step {
  constructor(machine, card) {
    super(machine);
    this.card = card;
  }
  cancel() {
    this.machine.endVisit();
    return "card";
  }
}

class NeedPin extends Visit {
  #wrong = 0;
  get name() {
    return "pin";
  }
  pin(code) {
    if (this.machine.bank.check(this.card, code)) {
      this.machine.step = new NeedAmount(this.machine, this.card);
      return "ok";
    }
    this.#wrong += 1;
    if (this.#wrong < 3) return "wrong";
    this.machine.bank.block(this.card);
    this.machine.endVisit();
    return "kept";
  }
}

class NeedAmount extends Visit {
  get name() {
    return "amount";
  }
  amount(rupees) {
    if (rupees % 100 !== 0) return "notes";
    if (rupees > this.machine.cash) return "short";
    if (!this.machine.bank.take(this.card, rupees)) return "balance";
    this.machine.cash -= rupees;
    this.machine.endVisit();
    return "paid";
  }
}

class CashMachine {
  constructor(bank, cash) {
    this.bank = bank;
    this.cash = cash;
    this.endVisit();
  }
  endVisit() {
    this.step = this.cash > 0 ? new Ready(this) : new Empty(this);
  }
  fill(amount) {
    return this.step.fill(amount);
  }
  insert(card) {
    return this.step.insert(card);
  }
  pin(code) {
    return this.step.pin(code);
  }
  amount(rupees) {
    return this.step.amount(rupees);
  }
  cancel() {
    return this.step.cancel();
  }
  state() {
    return this.step.name;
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
