class PayMethod {
  pay(amount) {
    throw new Error("write pay in your class");
  }

  left() {
    throw new Error("write left in your class");
  }
}

class Cash extends PayMethod {
  constructor(inHand) {
    super(); // TODO
  }

  pay(amount) {
    return false;
  }

  left() {
    return 0;
  }
}

class Upi extends PayMethod {
  constructor(balance, limit) {
    super();
  }

  pay(amount) {
    return false;
  }

  left() {
    return 0;
  }
}

class Khata extends PayMethod {
  constructor(limit) {
    super();
  }

  pay(amount) {
    return false;
  }

  left() {
    return 0;
  }
}

class Counter {
  collect(amount, method) {
    return false;
  }

  taken() {
    return 0;
  }

  refused() {
    return 0;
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
