class Unit {
  cost() {
    throw new Error("write cost in your class");
  }

  raiseCost(percent) {
    throw new Error("write raiseCost in your class");
  }

  canRaise(percent) {
    throw new Error("write canRaise in your class");
  }

  giveRaise(percent) {
    throw new Error("write giveRaise in your class");
  }
}

class Person extends Unit {
  constructor(pay, most) {
    super(); // TODO
  }

  cost() {
    return 0;
  }

  raiseCost(percent) {
    return 0;
  }

  canRaise(percent) {
    return false;
  }

  giveRaise(percent) {
    return false;
  }
}

class Team extends Unit {
  constructor(budget) {
    super();
  }

  add(unit) {
    return false;
  }

  cost() {
    return 0;
  }

  raiseCost(percent) {
    return 0;
  }

  canRaise(percent) {
    return false;
  }

  giveRaise(percent) {
    return false;
  }
}

// ---- The program around your classes. ----
class Agency extends Unit {
  constructor(hands, rate) {
    super();
    this.hands = hands;
    this.rate = rate;
  }

  cost() {
    return this.hands * this.rate;
  }

  raiseCost(percent) {
    return this.hands * Math.floor((this.rate * percent) / 100);
  }

  canRaise(percent) {
    return percent <= 10 && this.rate + Math.floor((this.rate * percent) / 100) <= 5000;
  }

  giveRaise(percent) {
    if (!this.canRaise(percent)) return false;
    this.rate += Math.floor((this.rate * percent) / 100);
    return true;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const units = new Map();
const say = (ok) => out.push(ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, key, a, b] = row.trim().split(" ");
  const unit = units.get(key);
  if (name === "person") units.set(key, new Person(Number(a), Number(b)));
  else if (name === "team") units.set(key, new Team(Number(a)));
  else if (name === "agency") units.set(key, new Agency(Number(a), Number(b)));
  else if (name === "cost") out.push(unit.cost());
  else if (name === "more") out.push(unit.raiseCost(Number(a)));
  else if (name === "add") say(units.get(a).add(unit));
  else if (name === "can") say(unit.canRaise(Number(a)));
  else say(unit.giveRaise(Number(a)));
}

console.log(out.join("\n"));
