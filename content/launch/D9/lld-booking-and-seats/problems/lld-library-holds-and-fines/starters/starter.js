class FinePolicy {
  fine(daysLate) {
    throw new Error("write fine in your class");
  }
}

class DailyFine extends FinePolicy {
  constructor(perDay, cap) {
    super(); // TODO
  }

  fine(daysLate) {
    return 0;
  }
}

class Library {
  constructor(policy, loanDays, limit) {}
  addCopies(title, count) {}
  borrow(member, title, day) {
    return "";
  }

  hold(member, title) {
    return 0;
  }

  giveBack(member, title, day) {
    return 0;
  }

  dropHold(member, title) {
    return false;
  }

  pay(member, amount) {
    return 0;
  }

  waiting(title) {
    return [];
  }

  kept(title) {
    return [];
  }
}

// ---- The program around your classes. ----
class LumpFine extends FinePolicy {
  constructor(amount) {
    super();
    this.amount = amount;
  }

  fine(daysLate) {
    return this.amount;
  }
}

const show = (members) => members.splice(0).join(" ") || "-";
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const libraries = new Map();
for (const row of rows.slice(1)) {
  const [name, key, ...w] = row.trim().split(" ");
  const lib = libraries.get(key);
  if (name === "open") {
    const [x, y] = w.slice(3).map(Number);
    libraries.set(key, new Library(w[2] === "daily" ? new DailyFine(x, y) : new LumpFine(x), +w[0], +w[1]));
  } else if (name === "copies") lib.addCopies(w[0], +w[1]);
  else if (name === "borrow") out.push(lib.borrow(w[0], w[1], +w[2]));
  else if (name === "back") out.push(lib.giveBack(w[0], w[1], +w[2]));
  else if (name === "hold") out.push(lib.hold(w[0], w[1]));
  else if (name === "drop") out.push(lib.dropHold(w[0], w[1]) ? "yes" : "no");
  else if (name === "pay") out.push(lib.pay(w[0], +w[1]));
  else out.push(show(name === "line" ? lib.waiting(w[0]) : lib.kept(w[0])));
}

console.log(out.join("\n"));
