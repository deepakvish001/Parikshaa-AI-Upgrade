class Clock {
  now() {
    throw new Error("write now in your class");
  }
}

class ParkingTicket {
  constructor(clock) {} // TODO
  fee() {
    return 0;
  }

  pay() {
    return 0;
  }

  leave() {
    return false;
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
