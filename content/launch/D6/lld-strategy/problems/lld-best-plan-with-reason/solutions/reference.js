class Usage {
  constructor(minutes, gigs) {
    this.minutes = minutes;
    this.gigs = gigs;
  }
}

class Quote {
  constructor(price, reason) {
    this.price = price;
    this.reason = reason;
  }
}

class Plan {
  quote(usage) {
    throw new Error("write quote in your class");
  }
}

class PayPerUse extends Plan {
  #perMinute;
  #perGig;
  constructor(perMinute, perGig) {
    super();
    this.#perMinute = perMinute;
    this.#perGig = perGig;
  }
  quote({ minutes, gigs }) {
    return new Quote(minutes * this.#perMinute + gigs * this.#perGig, `counted ${minutes} minutes and ${gigs} gb`);
  }
}

class Pack extends Plan {
  #price;
  #minutes;
  #gigs;
  constructor(price, minutes, gigs) {
    super();
    this.#price = price;
    this.#minutes = minutes;
    this.#gigs = gigs;
  }
  quote(usage) {
    const minutes = this.#minutes - usage.minutes;
    const gigs = this.#gigs - usage.gigs;
    if (minutes < 0 || gigs < 0) return null;
    return new Quote(this.#price, `unused ${minutes} minutes and ${gigs} gb`);
  }
}

class Adviser {
  #plans = new Map();
  add(name, plan) {
    if (this.#plans.has(name)) return false;
    this.#plans.set(name, plan);
    return true;
  }
  remove(name) {
    return this.#plans.delete(name);
  }
  advise(usage) {
    let winner = "";
    let best = null;
    for (const [name, plan] of this.#plans) {
      const quote = plan.quote(usage);
      if (quote !== null && (best === null || quote.price < best.price)) {
        winner = name;
        best = quote;
      }
    }
    return best === null ? "none" : `${winner} ${best.price} ${best.reason}`;
  }
}

// ---- The program around your classes. ----
class Trial extends Plan {
  asked = 0;
  constructor(price) {
    super();
    this.price = price;
  }
  quote(usage) {
    this.asked += 1;
    return new Quote(this.price, `asked ${this.asked} times`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const kinds = { use: PayPerUse, pack: Pack, trial: Trial };
const out = [];
const adviser = new Adviser();
for (const row of rows.slice(1)) {
  const [kind, name, ...rest] = row.trim().split(" ");
  const a = rest.map(Number);
  if (kind === "advise") out.push(adviser.advise(new Usage(Number(name), a[0])));
  else if (kind === "remove") out.push(adviser.remove(name) ? "removed" : "unknown");
  else out.push(adviser.add(name, new kinds[kind](...a)) ? "added" : "taken");
}
console.log(out.join("\n"));
