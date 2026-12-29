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

class Pool {
  constructor(free, waiting) {
    this.free = [...free].sort((a, b) => a - b);
    this.waiting = [...waiting].sort((a, b) => a.number - b.number);
  }
  add(ticket) {
    if (this.free.length > 0) ticket.seat = this.free.shift();
    else this.waiting.push(ticket);
  }
  remove(ticket) {
    if (ticket.seat > 0) {
      this.free = [...this.free, ticket.seat].sort((a, b) => a - b);
      ticket.seat = 0;
    } else this.waiting.splice(this.waiting.indexOf(ticket), 1);
  }
  fill(notice) {
    while (this.free.length > 0 && this.waiting.length > 0) {
      const ticket = this.waiting.shift();
      ticket.seat = this.free.shift();
      notice.movedUp(ticket.number, ticket.seat);
    }
  }
}

class Quota {
  #longest;
  #rule;
  constructor(seats, longest, rule) {
    this.pool = new Pool(seats, []);
    this.#longest = longest;
    this.#rule = rule;
  }
  takes(age, woman) {
    const hasRoom = this.pool.free.length > 0 || this.pool.waiting.length < this.#longest;
    return hasRoom && this.#rule.allows(age, woman);
  }
}

class Train {
  #notice;
  #quotas = new Map();
  #tickets = [];
  #size = 0;
  #charted = false;
  constructor(notice) {
    this.#notice = notice;
  }
  addQuota(name, seats, longest, rule) {
    if (this.#charted || this.#quotas.has(name)) return false;
    const numbers = Array.from({ length: seats }, (_, i) => this.#size + 1 + i);
    this.#quotas.set(name, new Quota(numbers, longest, rule));
    this.#size += seats;
    return true;
  }
  book(quota, age, woman) {
    const found = this.#quotas.get(quota);
    if (this.#charted || !found || !found.takes(age, woman)) return 0;
    const ticket = { number: this.#tickets.length + 1, pool: found.pool, seat: 0, cancelled: false };
    this.#tickets.push(ticket);
    ticket.pool.add(ticket);
    return ticket.number;
  }
  cancel(number) {
    const ticket = this.#tickets[number - 1];
    if (!ticket || ticket.cancelled) return false;
    ticket.cancelled = true;
    ticket.pool.remove(ticket);
    ticket.pool.fill(this.#notice);
    return true;
  }
  makeChart() {
    if (this.#charted) return false;
    this.#charted = true;
    const pools = [...this.#quotas.values()].map((quota) => quota.pool);
    const whole = new Pool(pools.flatMap((p) => p.free), pools.flatMap((p) => p.waiting));
    for (const ticket of this.#tickets) ticket.pool = whole;
    whole.fill(this.#notice);
    return true;
  }
  status(number) {
    const ticket = this.#tickets[number - 1];
    if (!ticket) return "unknown";
    if (ticket.cancelled) return "cancelled";
    return ticket.seat > 0 ? `seat ${ticket.seat}` : `waiting ${ticket.pool.waiting.indexOf(ticket) + 1}`;
  }
  seats() {
    const row = new Array(this.#size).fill(0);
    for (const ticket of this.#tickets) if (ticket.seat > 0) row[ticket.seat - 1] = ticket.number;
    return row;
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
