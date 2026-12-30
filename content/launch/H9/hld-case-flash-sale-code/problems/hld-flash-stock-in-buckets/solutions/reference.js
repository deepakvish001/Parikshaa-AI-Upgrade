class Stock {
  constructor(total, k, keep, pace) {
    Object.assign(this, { total, k, keep, pace });
    this.buckets = Array.from({ length: k }, (_, i) => ({ lamps: Math.floor(total / k) + (i < total % k ? 1 : 0), second: -1, handed: 0 }));
    this.holds = new Map(); // buyer -> { end, buyer }
    this.line = []; // every hold made, the oldest first
    this.swept = 0; // how many of the line have run out
    this.paid = new Set();
  }

  giveBack(buyer) {
    this.holds.delete(buyer);
    this.buckets[buyer % this.k].lamps += 1;
  }

  /** Give back every hold that has run out; one that is no longer the buyer's hold is only passed over. */
  sweep(now) {
    for (; this.swept < this.line.length && this.line[this.swept].end <= now; this.swept++) {
      const hold = this.line[this.swept];
      if (this.holds.get(hold.buyer) === hold) this.giveBack(hold.buyer);
    }
  }

  refill(home) {
    const source = this.buckets.reduce((best, bucket) => (bucket.lamps > best.lamps ? bucket : best));
    const moved = Math.ceil(source.lamps / 2);
    source.lamps -= moved;
    home.lamps += moved;
  }

  hold(now, buyer) {
    this.sweep(now);
    if (this.holds.has(buyer) || this.paid.has(buyer)) return "again";
    if (this.paid.size === this.total) return "sold out";
    if (this.paid.size + this.holds.size === this.total) return "wait";
    const home = this.buckets[buyer % this.k];
    if (home.second !== now) Object.assign(home, { second: now, handed: 0 });
    if (home.handed === this.pace) return "busy";
    if (home.lamps === 0) this.refill(home);
    home.lamps -= 1;
    home.handed += 1;
    const hold = { end: now + this.keep, buyer };
    this.holds.set(buyer, hold);
    this.line.push(hold);
    return "held";
  }

  pay(now, buyer) {
    this.sweep(now);
    if (this.paid.has(buyer)) return "again";
    if (!this.holds.delete(buyer)) return "no hold";
    this.paid.add(buyer);
    return "paid";
  }

  cancel(now, buyer) {
    this.sweep(now);
    if (!this.holds.has(buyer)) return "no hold";
    this.giveBack(buyer);
    return "freed";
  }

  free(now) {
    this.sweep(now);
    return this.buckets.map(({ lamps }) => lamps);
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const stock = new Stock(...lines[1].split(" ").map(Number));
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, ...rest] = line.split(" ");
    const [now, buyer] = rest.map(Number);
    if (kind === "free") out.push(["free", ...stock.free(now)].join(" "));
    else if (kind === "hold") out.push(`${buyer} ${stock.hold(now, buyer)}`);
    else if (kind === "pay") out.push(`${buyer} ${stock.pay(now, buyer)}`);
    else out.push(`${buyer} ${stock.cancel(now, buyer)}`);
  }
  console.log(out.join("\n"));
}

main();
