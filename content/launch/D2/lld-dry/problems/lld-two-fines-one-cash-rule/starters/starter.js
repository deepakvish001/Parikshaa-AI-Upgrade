class CashRule {
  payable(amount) {
    throw new Error("write payable in your class");
  }
}

class RoundUp extends CashRule {
  constructor(step) {
    super(); // TODO
  }

  setStep(step) {}
  payable(amount) {
    return 0;
  }
}

// 3 days free, then 2 rupees a day: used by the library and the mess.
class LateFee {
  amount(days) {
    return Math.max(0, days - 3) * 2;
  }
}

class LibraryDesk {
  #fee = new LateFee();
  constructor(cash) {}
  setRate(rate) {}
  fine(days) {
    const amount = this.#fee.amount(days);
    return Math.ceil(amount / 5) * 5;
  }
}

class MessDesk {
  #fee = new LateFee();
  constructor(cash) {}
  setFreeDays(days) {}
  fine(days) {
    const amount = this.#fee.amount(days);
    return Math.ceil(amount / 5) * 5;
  }
}

// ---- The program around your classes. ----
class Counter extends CashRule {
  constructor(inner) {
    super();
    this.inner = inner;
    this.asked = 0;
  }

  payable(amount) {
    this.asked++;
    return this.inner.payable(amount);
  }
}

class Hostel {
  constructor() {
    this.round = new RoundUp(5);
    this.cash = new Counter(this.round);
    this.library = new LibraryDesk(this.cash);
    this.mess = new MessDesk(this.cash);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const hostels = new Map([["main", new Hostel()]]);
let here = hostels.get("main");
for (const row of rows.slice(1)) {
  const [what, word] = row.trim().split(" ");
  const n = Number(word);
  if (what === "hostel") {
    if (!hostels.has(word)) hostels.set(word, new Hostel());
    here = hostels.get(word);
  } else if (what === "step") here.round.setStep(n);
  else if (what === "rate") here.library.setRate(n);
  else if (what === "free") here.mess.setFreeDays(n);
  else if (what === "library") out.push(here.library.fine(n));
  else if (what === "mess") out.push(here.mess.fine(n));
  else out.push(here.cash.asked);
}

console.log(out.join("\n"));
