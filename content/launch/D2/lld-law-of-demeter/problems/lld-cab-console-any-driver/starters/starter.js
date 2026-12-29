class Driver {
  pay(amount) {
    throw new Error("write pay in your class");
  }

  left() {
    throw new Error("write left in your class");
  }
}

class Card {
  constructor(balance) {
    this.balance = balance;
  }
}

class Wallet {
  constructor(card, cash) {
    this.card = card;
    this.cash = cash;
  }
}

class CardDriver extends Driver {
  constructor(card, cash) {
    super();
    this.wallet = new Wallet(new Card(card), cash);
  }

  pay(amount) {
    return false; // TODO
  }

  left() {
    return this.wallet.card.balance + this.wallet.cash;
  }
}

class Console {
  #collected = 0;
  #refused = 0;
  collect(driver, amount) {
    if (driver instanceof CardDriver && driver.wallet.card.balance >= amount) {
      driver.wallet.card.balance -= amount;
      this.#collected += amount;
      return true;
    }

    this.#refused++;
    return false;
  }

  collected() {
    return this.#collected;
  }

  refused() {
    return this.#refused;
  }
}

// ---- The program around your classes. ----
class FleetDriver extends Driver {
  constructor(account) {
    super();
    this.account = account;
    this.asked = 0;
  }

  pay(amount) {
    this.asked++;
    if (this.account < amount) return false;
    this.account -= amount;
    return true;
  }

  left() {
    return this.account;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const desk = new Console();
const drivers = new Map();
for (const row of rows.slice(1)) {
  const [name, who, a, b] = row.trim().split(" ");
  if (name === "driver") drivers.set(who, new CardDriver(Number(a), Number(b)));
  else if (name === "fleet") drivers.set(who, new FleetDriver(Number(a)));
  else if (name === "fee") out.push(desk.collect(drivers.get(who), Number(a)) ? "paid" : "refused");
  else if (name === "left") out.push(drivers.get(who).left());
  else if (name === "asked") out.push(drivers.get(who).asked);
  else out.push(name === "collected" ? desk.collected() : desk.refused());
}

console.log(out.join("\n"));
