class QuotaRule {
  allows(age, woman) {
    throw new Error("write allows in your class");
  }
}

class Notice {
  movedUp(ticket, seat) {
    throw new Error("write movedUp in your class");
  }
}

class Train {
  constructor(notice) {} // TODO
  addQuota(name, seats, longest, rule) {
    return false;
  }

  book(quota, age, woman) {
    return 0;
  }

  cancel(ticket) {
    return false;
  }

  makeChart() {
    return false;
  }

  status(ticket) {
    return "";
  }

  seats() {
    return [];
  }
}

// ---- The program around your classes. ----
class All extends QuotaRule {
  allows(age, woman) {
    return true;
  }
}

class Women extends QuotaRule {
  allows(age, woman) {
    return woman;
  }
}

class FromAge extends QuotaRule {
  constructor(least) {
    super();
    this.least = least;
  }

  allows(age, woman) {
    return age >= this.least;
  }
}

const out = [];

class Printer extends Notice {
  movedUp(ticket, seat) {
    out.push(`up ${ticket} ${seat}`);
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const train = new Train(new Printer());
const word = (ok) => (ok ? "yes" : "no");
for (const row of rows.slice(1)) {
  const [name, a, b, c, kind, least] = row.trim().split(" ");
  if (name === "quota") {
    const rule = kind === "all" ? new All() : kind === "women" ? new Women() : new FromAge(Number(least));
    out.push(word(train.addQuota(a, Number(b), Number(c), rule)));
  } else if (name === "book") out.push(train.book(a, Number(b), c === "w"));
  else if (name === "cancel") out.push(word(train.cancel(Number(a))));
  else if (name === "chart") out.push(word(train.makeChart()));
  else if (name === "status") out.push(train.status(Number(a)));
  else {
    const seats = train.seats();
    out.push(seats.join(" ") || "-");
    seats.length = 0;
  }
}

console.log(out.join("\n"));
