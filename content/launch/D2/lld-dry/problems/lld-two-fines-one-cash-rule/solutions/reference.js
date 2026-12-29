class CashRule {
  payable(amount) {
    throw new Error("write payable in your class");
  }
}

class RoundUp extends CashRule {
  #step;
  constructor(step) {
    super();
    this.#step = step;
  }
  setStep(step) {
    this.#step = step;
  }
  payable(amount) {
    return Math.ceil(amount / this.#step) * this.#step;
  }
}

class LibraryDesk {
  #cash;
  #rate = 2;
  constructor(cash) {
    this.#cash = cash;
  }
  setRate(rate) {
    this.#rate = rate;
  }
  fine(days) {
    const late = Math.max(0, days - 3) * this.#rate;
    return this.#cash.payable(days > 14 ? late + 50 : late);
  }
}

class MessDesk {
  #cash;
  #freeDays = 3;
  constructor(cash) {
    this.#cash = cash;
  }
  setFreeDays(days) {
    this.#freeDays = days;
  }
  fine(days) {
    const late = Math.max(0, days - this.#freeDays) * 2;
    return this.#cash.payable(Math.min(60, late));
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
