class Till {
  charge(who, amount) {
    throw new Error("write charge in your class");
  }
}

class Cinema {
  constructor(till, holdFor) {} // TODO
  addShow(show) {
    return false;
  }

  addSeats(show, kind, price, count) {
    return 0;
  }

  hold(show, who, seats, now) {
    return 0;
  }

  pay(number, now) {
    return "";
  }

  release(number, now) {
    return false;
  }

  free(show, kind, now) {
    return [];
  }
}

// ---- The program around your classes. ----
const out = [];

class Wallets extends Till {
  money = new Map();
  add(who, amount) {
    this.money.set(who, (this.money.get(who) ?? 0) + amount);
  }

  charge(who, amount) {
    const ok = (this.money.get(who) ?? 0) >= amount;
    if (ok) this.add(who, -amount);
    out.push(`till ${who} ${amount} ${ok ? "yes" : "no"}`);
    return ok;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const seats = [];
let till, cinema;
for (const row of rows.slice(1)) {
  const [name, ...w] = row.trim().split(" ");
  const n = w.map(Number);
  if (name === "new") {
    till = new Wallets();
    cinema = new Cinema(till, n[0]);
  } else if (name === "wallet") till.add(w[0], n[1]);
  else if (name === "show") out.push(cinema.addShow(w[0]) ? "yes" : "no");
  else if (name === "seats") out.push(cinema.addSeats(w[0], w[1], n[2], n[3]));
  else if (name === "hold") {
    seats.splice(0, seats.length, ...n.slice(4));
    out.push(cinema.hold(w[0], w[1], seats, n[2]));
  } else if (name === "pay") {
    const word = cinema.pay(n[0], n[1]);
    out.push(word);
  } else if (name === "release") out.push(cinema.release(n[0], n[1]) ? "yes" : "no");
  else out.push(cinema.free(w[0], w[1], n[2]).join(" ") || "-");
}

console.log(out.join("\n"));
