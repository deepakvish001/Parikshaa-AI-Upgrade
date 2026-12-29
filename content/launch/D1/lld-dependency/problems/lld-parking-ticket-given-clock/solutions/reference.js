class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

class ParkingTicket {
  #clock;
  #entered;
  #paid = 0;
  #paidAt = null;
  #out = false;
  constructor(clock) {
    this.#clock = clock;
    this.#entered = clock.now();
  }
  fee() {
    return this.#due(this.#clock.now());
  }
  pay() {
    const now = this.#clock.now();
    const due = this.#due(now);
    if (due > 0) {
      this.#paid += due;
      this.#paidAt = now;
    }
    return due;
  }
  leave() {
    if (this.#out || this.fee() > 0) return false;
    this.#out = true;
    return true;
  }
  #due(now) {
    if (this.#out || (this.#paidAt !== null && now - this.#paidAt <= 10)) return 0;
    return this.#price(now - this.#entered) - this.#paid;
  }
  #price(minutes) {
    if (minutes <= 15) return 0;
    const days = Math.floor(minutes / 1440);
    return days * 150 + Math.min(150, Math.ceil((minutes % 1440) / 60) * 20);
  }
}

// ---- The program around your classes. ----
class HandClock extends Clock {
  time = 0;
  now() {
    return this.time;
  }
}

const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const clocks = { gate: new HandClock(), tower: new HandClock() };
const tickets = [];
for (const row of rows.slice(1)) {
  const [name, x, y] = row.trim().split(" ");
  if (name === "tick") clocks[x].time += Number(y);
  else if (name === "enter") tickets.push(new ParkingTicket(clocks[x]));
  else {
    const t = tickets[Number(x) - 1];
    if (name === "leave") out.push(t.leave() ? "yes" : "no");
    else out.push(name === "fee" ? t.fee() : t.pay());
  }
}
console.log(out.join("\n"));
