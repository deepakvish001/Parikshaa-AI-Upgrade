class Ticket {
  ride(km) {
    throw new Error("write ride in your class");
  }
  fare() {
    throw new Error("write fare in your class");
  }
}

class OrdinaryTicket extends Ticket {
  #km = 0;
  ride(km) {
    this.#km += km;
  }
  fare() {
    return 2 * this.#km;
  }
}

class ExpressTicket extends Ticket {
  #fare = 0;
  ride(km) {
    this.#fare += 3 * km + 20;
  }
  fare() {
    return this.#fare;
  }
}

class DayTicket extends Ticket {
  ride(km) {}
  fare() {
    return 100;
  }
}

class TicketFactory {
  create(kind) {
    switch (kind) {
      case "ordinary":
        return new OrdinaryTicket();
      case "express":
        return new ExpressTicket();
      case "day":
        return new DayTicket();
      default:
        throw new Error("unknown ticket: " + kind);
    }
  }
}

// ---- The program around your classes. ----
const rows = require("fs").readFileSync(0, "utf8").trim().split("\n");
const out = [];
const factory = new TicketFactory();
const tickets = new Map();
for (const row of rows.slice(1)) {
  const [name, who, last] = row.trim().split(" ");
  const ticket = tickets.get(who);
  if (name === "buy") {
    try {
      tickets.set(who, factory.create(last));
      out.push("sold");
    } catch (e) {
      out.push("refused");
    }
  } else if (name === "ride") {
    if (ticket) ticket.ride(Number(last));
  } else {
    out.push(ticket ? ticket.fare() : "none");
  }
}
console.log(out.join("\n"));
