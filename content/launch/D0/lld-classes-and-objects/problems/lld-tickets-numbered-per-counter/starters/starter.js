class Ticket {
  // TODO: the constructor is yours
  static madeSoFar() {
    return 0;
  }

  passenger() {
    return "";
  }

  label() {
    return "";
  }

  number() {
    return 0;
  }
}

class BookingCounter {
  constructor(code) {}
  issue(passenger) {
    return new Ticket();
  }

  cancel(ticket) {
    return false;
  }

  issued() {
    return 0;
  }

  active() {
    return 0;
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
