class PayMethod {
  pay(amount) {
    throw new Error("write pay in your class");
  }
  left() {
    throw new Error("write left in your class");
  }
}

class Cash extends PayMethod {
  #money;
  constructor(inHand) {
    super();
    this.#money = inHand;
  }
  pay(amount) {
    if (amount > this.#money) return false;
    this.#money -= amount;
    return true;
  }
  left() {
    return this.#money;
  }
}

class Upi extends PayMethod {
  #balance;
  #limit;
  constructor(balance, limit) {
    super();
    this.#balance = balance;
    this.#limit = limit;
  }
  pay(amount) {
    if (amount > this.#limit || amount > this.#balance) return false;
    this.#balance -= amount;
    return true;
  }
  left() {
    return this.#balance;
  }
}

class Khata extends PayMethod {
  #limit;
  #owed = 0;
  constructor(limit) {
    super();
    this.#limit = limit;
  }
  pay(amount) {
    if (this.#owed + amount > this.#limit) return false;
    this.#owed += amount;
    return true;
  }
  left() {
    return this.#limit - this.#owed;
  }
}

class Counter {
  #taken = 0;
  #refused = 0;
  collect(amount, method) {
    const paid = method.pay(amount);
    if (paid) this.#taken += amount;
    else this.#refused++;
    return paid;
  }
  taken() {
    return this.#taken;
  }
  refused() {
    return this.#refused;
  }
}

// ---- The program around your classes. ----
class Coupons extends PayMethod {
  constructor(count, worth) {
    super();
    this.count = count;
    this.worth = worth;
  }
  pay(amount) {
    if (this.count === 0 || amount > this.worth) return false;
    this.count--;
    return true;
  }
  left() {
    return this.count * this.worth;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const counter = new Counter();
const methods = new Map();
for (const row of rows.slice(1)) {
  const [word, name, ...rest] = row.trim().split(" ");
  const [a, b] = rest.map(Number);
  if (word === "cash") methods.set(name, new Cash(a));
  else if (word === "upi") methods.set(name, new Upi(a, b));
  else if (word === "khata") methods.set(name, new Khata(a));
  else if (word === "coupons") methods.set(name, new Coupons(a, b));
  else if (word === "bill") out.push(counter.collect(a, methods.get(name)) ? "paid" : "refused");
  else if (word === "left") out.push(methods.get(name).left());
  else out.push(word === "taken" ? counter.taken() : counter.refused());
}
console.log(out.join("\n"));
