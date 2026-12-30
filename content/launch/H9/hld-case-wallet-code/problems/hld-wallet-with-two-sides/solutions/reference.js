class Ledger {
  constructor(limit, rate) {
    this.limit = limit;
    this.rate = rate;
    this.now = new Map();
    this.entries = new Map(); // name -> its { day, key, change, after }
    this.used = new Map(); // key -> the request that used it up
    this.payments = new Map();
    this.spent = new Map(); // "giver day" -> the sum of that day
  }

  /** The only place where money moves: all sides of it, or nothing. */
  write(key, day, request, changes) {
    this.used.set(key, request);
    for (const [name, change] of changes) {
      if (change === 0) continue;
      const after = this.balance(name) + change;
      this.now.set(name, after);
      if (!this.entries.has(name)) this.entries.set(name, []);
      this.entries.get(name).push({ day, key, change, after });
    }
    return "done";
  }

  pay(key, day, giver, taker, amount) {
    const request = `pay ${giver} ${taker} ${amount}`;
    if (this.used.has(key)) return this.used.get(key) === request ? "done" : "clash";
    let fee = 0;
    if (giver !== "bank") {
      const spent = (this.spent.get(`${giver} ${day}`) ?? 0) + amount;
      if (this.balance(giver) < amount) return "short";
      if (spent > this.limit) return "limit";
      this.spent.set(`${giver} ${day}`, spent);
      fee = Math.floor((amount * this.rate) / 1000);
    }
    this.payments.set(key, { giver, taker, total: amount, fee, refunded: 0 });
    return this.write(key, day, request, [[giver, -amount], [taker, amount - fee], ["market", fee]]);
  }

  refund(key, day, paid, amount) {
    const request = `refund ${paid} ${amount}`;
    if (this.used.has(key)) return this.used.get(key) === request ? "done" : "clash";
    const payment = this.payments.get(paid);
    if (payment === undefined) return "unknown";
    const { giver, taker, total, fee, refunded } = payment;
    const after = refunded + amount;
    if (after > total) return "over";
    const back = Math.floor((fee * after) / total) - Math.floor((fee * refunded) / total);
    if (this.balance(taker) < amount - back) return "short";
    payment.refunded = after;
    return this.write(key, day, request, [[giver, amount], [taker, back - amount], ["market", -back]]);
  }

  balance(name) {
    return this.now.get(name) ?? 0;
  }

  page(name, day) {
    const entries = this.entries.get(name) ?? [];
    let [at, end] = [0, entries.length]; // the first entry of this day or later is from at to end
    while (at < end) {
      const middle = (at + end) >> 1;
      if (entries[middle].day < day) at = middle + 1;
      else end = middle;
    }
    const start = at > 0 ? entries[at - 1].after : 0;
    const lines = [];
    for (; at < entries.length && entries[at].day === day; at++) {
      const { key, change } = entries[at];
      lines.push({ key, change });
    }
    return { start, lines };
  }
}

// ---- The program around your class. ----
function main() {
  const input = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const ledger = new Ledger(...input[1].split(" ").map(Number));
  const names = new Set(["bank", "market"]);
  const out = [];
  for (const row of input.slice(2)) {
    const [kind, ...w] = row.split(" ");
    if (kind === "pay") {
      names.add(w[2]).add(w[3]);
      out.push(`${w[0]} ${ledger.pay(w[0], Number(w[1]), w[2], w[3], Number(w[4]))}`);
    } else if (kind === "refund") {
      out.push(`${w[0]} ${ledger.refund(w[0], Number(w[1]), w[2], Number(w[3]))}`);
    } else if (kind === "balance") {
      out.push(`${w[0]} ${ledger.balance(w[0])}`);
    } else if (kind === "page") {
      const { start, lines } = ledger.page(w[0], Number(w[1]));
      out.push([w[0], start, ...lines.map(({ key, change }) => `${key}:${change < 0 ? "" : "+"}${change}`)].join(" "));
    } else {
      out.push(`total ${[...names].reduce((sum, name) => sum + ledger.balance(name), 0)}`);
    }
  }
  console.log(out.join("\n"));
}

main();
