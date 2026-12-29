class Offer {
  priceAfter(total) {
    throw new Error("write priceAfter in your class");
  }
}

class NoOffer extends Offer {
  priceAfter(total) {
    return total;
  }
}

class FlatOff extends Offer {
  #amount;
  constructor(amount) {
    super();
    this.#amount = amount;
  }
  priceAfter(total) {
    return Math.max(0, total - this.#amount);
  }
}

class PercentOff extends Offer {
  #percent;
  constructor(percent) {
    super();
    this.#percent = percent;
  }
  priceAfter(total) {
    return total - Math.floor((total * this.#percent) / 100);
  }
}

class Counter {
  #offer;
  #earned = 0;
  constructor(offer) {
    this.#offer = offer;
  }
  setOffer(offer) {
    this.#offer = offer;
  }
  bill(total) {
    const price = this.#offer.priceAfter(total);
    this.#earned += price;
    return price;
  }
  earned() {
    return this.#earned;
  }
}

// ---- The program around your classes. ----
class HalfAbove extends Offer {
  constructor(limit) {
    super();
    this.limit = limit;
  }
  priceAfter(total) {
    return total - Math.floor(Math.max(0, total - this.limit) / 2);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const counters = [new Counter(new NoOffer()), new Counter(new NoOffer())];
for (const row of rows.slice(1)) {
  const [name, ...rest] = row.trim().split(" ");
  const [c, a] = rest.map(Number);
  const counter = counters[c - 1];
  if (name === "none") counter.setOffer(new NoOffer());
  else if (name === "flat") counter.setOffer(new FlatOff(a));
  else if (name === "percent") counter.setOffer(new PercentOff(a));
  else if (name === "half") counter.setOffer(new HalfAbove(a));
  else out.push(name === "bill" ? counter.bill(a) : counter.earned());
}
console.log(out.join("\n"));
