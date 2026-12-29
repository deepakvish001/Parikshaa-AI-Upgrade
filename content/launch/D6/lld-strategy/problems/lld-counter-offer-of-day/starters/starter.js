class Offer {
  priceAfter(total) {
    throw new Error("write priceAfter in your class");
  }
}

class NoOffer extends Offer {
  priceAfter(total) {
    return 0; // TODO
  }
}

class FlatOff extends Offer {
  constructor(amount) {
    super();
  }

  priceAfter(total) {
    return 0;
  }
}

class PercentOff extends Offer {
  constructor(percent) {
    super();
  }

  priceAfter(total) {
    return 0;
  }
}

class Counter {
  constructor(offer) {}
  setOffer(offer) {}
  bill(total) {
    return 0;
  }

  earned() {
    return 0;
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
