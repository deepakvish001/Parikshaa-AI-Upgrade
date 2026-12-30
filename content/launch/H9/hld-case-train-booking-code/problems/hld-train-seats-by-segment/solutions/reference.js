class Train {
  constructor(seats, stops, keep, age) {
    this.keep = keep;
    this.age = age;
    // parts[s][p] is the name that has part p (stop p to p + 1) of seat s + 1
    this.parts = Array.from({ length: seats }, () => Array(stops - 1).fill(null));
    this.tickets = new Map(); // name -> { seat, a, b, end }; end is null when paid
    this.ends = []; // { end, name } in the order the holds were made
    this.first = 0; // the first entry of ends that is not cleared yet
    this.shown = new Map(); // "a-b" -> { when, number }, read by count alone
  }

  /** Take away every hold that is over by now. */
  clear(now) {
    while (this.first < this.ends.length && this.ends[this.first].end <= now) {
      const { end, name } = this.ends[this.first];
      this.first += 1;
      if (this.tickets.get(name)?.end === end) this.release(name);
    }
  }

  release(name) {
    const { seat, a, b } = this.tickets.get(name);
    this.tickets.delete(name);
    this.parts[seat].fill(null, a, b);
  }

  /** The indexes of the seats that are free on the whole way. */
  free(a, b) {
    return [...this.parts.keys()].filter((s) => this.parts[s].slice(a, b).every((owner) => owner === null));
  }

  stretch(seat, a, b) {
    const row = this.parts[seat];
    while (a > 0 && row[a - 1] === null) a -= 1;
    while (b < row.length && row[b] === null) b += 1;
    return b - a;
  }

  hold(now, name, a, b) {
    this.clear(now);
    if (this.tickets.has(name)) return this.tickets.get(name).seat + 1;
    let best = null;
    let shortest = Infinity;
    for (const seat of this.free(a, b)) {
      const stretch = this.stretch(seat, a, b);
      if (stretch < shortest) [best, shortest] = [seat, stretch];
    }
    if (best === null) return null;
    this.parts[best].fill(name, a, b);
    const end = now + this.keep;
    this.tickets.set(name, { seat: best, a, b, end });
    this.ends.push({ end, name });
    return best + 1;
  }

  pay(now, name) {
    this.clear(now);
    if (!this.tickets.has(name)) return false;
    this.tickets.get(name).end = null;
    return true;
  }

  cancel(now, name) {
    this.clear(now);
    if (!this.tickets.has(name)) return false;
    this.release(name);
    return true;
  }

  count(now, a, b) {
    this.clear(now);
    const old = this.shown.get(`${a}-${b}`);
    if (old !== undefined && now < old.when + this.age) return old.number;
    const number = this.free(a, b).length;
    this.shown.set(`${a}-${b}`, { when: now, number });
    return number;
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const train = new Train(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [word, at, ...rest] = line.split(" ");
    const now = Number(at);
    const [name] = rest;
    if (word === "hold") {
      const seat = train.hold(now, name, Number(rest[1]), Number(rest[2]));
      out.push(`${name} ${seat === null ? "none" : `seat ${seat}`}`);
    } else if (word === "pay") {
      out.push(`${name} ${train.pay(now, name) ? "paid" : "refund"}`);
    } else if (word === "cancel") {
      out.push(`${name} ${train.cancel(now, name) ? "back" : "nothing"}`);
    } else {
      const [a, b] = rest.map(Number);
      out.push(`${a}-${b} free ${train.count(now, a, b)}`);
    }
  }
  console.log(out.join("\n"));
}

main();
