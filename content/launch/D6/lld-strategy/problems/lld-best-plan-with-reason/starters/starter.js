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
  constructor(perMinute, perGig) {
    super(); // TODO
  }

  quote(usage) {
    return null;
  }
}

class Pack extends Plan {
  constructor(price, minutes, gigs) {
    super();
  }

  quote(usage) {
    return null;
  }
}

class Adviser {
  add(name, plan) {
    return false;
  }

  remove(name) {
    return false;
  }

  advise(usage) {
    return "";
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
