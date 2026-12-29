class Till {
  charge(who, amount) {
    throw new Error("write charge in your class");
  }
}

class Hold {
  #until;
  constructor(who, amount, until) {
    this.who = who;
    this.amount = amount;
    this.#until = until;
    this.state = "open";
  }
  isOpen(now) {
    return this.state === "open" && now < this.#until;
  }
  blocks(now) {
    return this.state === "paid" || this.isOpen(now);
  }
}

class Seat {
  #last = null;
  constructor(kind, price) {
    this.kind = kind;
    this.price = price;
  }
  isFree(now) {
    return !this.#last?.blocks(now);
  }
  take(hold) {
    this.#last = hold;
  }
}

class Cinema {
  #till;
  #holdFor;
  #shows = new Map();
  #holds = [];
  constructor(till, holdFor) {
    this.#till = till;
    this.#holdFor = holdFor;
  }
  addShow(show) {
    if (this.#shows.has(show)) return false;
    this.#shows.set(show, []);
    return true;
  }
  addSeats(show, kind, price, count) {
    const seats = this.#shows.get(show);
    if (!seats || seats.some((s) => s.kind === kind)) return 0;
    const first = seats.length + 1;
    for (let i = 0; i < count; i++) seats.push(new Seat(kind, price));
    return first;
  }
  hold(show, who, seats, now) {
    const chosen = seats.map((n) => this.#shows.get(show)?.[n - 1]);
    if (!chosen.every((seat) => seat?.isFree(now))) return 0;
    const amount = chosen.reduce((sum, seat) => sum + seat.price, 0);
    const hold = new Hold(who, amount, now + this.#holdFor);
    for (const seat of chosen) seat.take(hold);
    return this.#holds.push(hold);
  }
  pay(number, now) {
    const hold = this.#holds[number - 1];
    if (!hold) return "unknown";
    if (hold.state === "paid") return "paid";
    if (!hold.isOpen(now)) return "over";
    if (!this.#till.charge(hold.who, hold.amount)) return "declined";
    hold.state = "paid";
    return "ok";
  }
  release(number, now) {
    const hold = this.#holds[number - 1];
    if (!hold?.isOpen(now)) return false;
    hold.state = "released";
    return true;
  }
  free(show, kind, now) {
    const seats = this.#shows.get(show) ?? [];
    return seats.flatMap((s, i) => (s.kind === kind && s.isFree(now) ? [i + 1] : []));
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
