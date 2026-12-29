class Ticket {
  static #made = 0;
  #passenger;
  #label;
  #number;
  constructor(passenger, label) {
    this.#passenger = passenger;
    this.#label = label;
    this.#number = ++Ticket.#made;
  }
  static madeSoFar() {
    return Ticket.#made;
  }
  passenger() {
    return this.#passenger;
  }
  label() {
    return this.#label;
  }
  number() {
    return this.#number;
  }
}

class BookingCounter {
  #code;
  #issued = 0;
  #active = new Set();
  constructor(code) {
    this.#code = code;
  }
  issue(passenger) {
    this.#issued++;
    const ticket = new Ticket(passenger, `${this.#code}-${this.#issued}`);
    this.#active.add(ticket);
    return ticket;
  }
  cancel(ticket) {
    return this.#active.delete(ticket);
  }
  issued() {
    return this.#issued;
  }
  active() {
    return this.#active.size;
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const counters = new Map();
const tickets = [];
for (const row of rows.slice(1)) {
  const [command, a, b] = row.trim().split(" ");
  if (command === "open") counters.set(a, new BookingCounter(b));
  else if (command === "issue") {
    const t = counters.get(a).issue(b);
    tickets.push(t);
    out.push(`${t.label()} ${t.number()}`);
  } else if (command === "cancel") out.push(counters.get(a).cancel(tickets[Number(b) - 1]) ? "ok" : "refused");
  else if (command === "show") {
    const t = tickets[Number(a) - 1];
    out.push(`${t.passenger()} ${t.label()} ${t.number()}`);
  } else if (command === "counts") out.push(`${counters.get(a).issued()} ${counters.get(a).active()}`);
  else out.push(Ticket.madeSoFar());
}
console.log(out.join("\n"));
