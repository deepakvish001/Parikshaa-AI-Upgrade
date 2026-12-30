class Limiter {
  constructor(low, high, target, keep) {
    // A cut starts the next round; a call's token is the round it started in.
    Object.assign(this, { low, high, target, keep, limit: low, open: 0, good: 0, round: 1 });
  }

  start() {
    if (this.open >= this.limit) return false;
    this.open += 1;
    return this.round;
  }

  done(token, took) {
    const busy = 2 * this.open >= this.limit;
    this.open -= 1;
    if (token !== this.round) return;
    if (took > this.target) {
      this.limit = Math.max(this.low, Math.floor((this.limit * this.keep) / 100));
      this.good = 0;
      this.round += 1;
    } else if (busy) {
      this.good += 1;
      if (this.good === this.limit) {
        this.limit = Math.min(this.high, this.limit + 1);
        this.good = 0;
      }
    }
  }
}

// ---- The program around your class. ----
function main() {
  const lines = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
  const limiter = new Limiter(...lines[1].split(" ").map(Number));
  const calls = new Map();
  const out = [];
  for (const line of lines.slice(2)) {
    const [kind, now, name] = line.split(" ");
    if (kind === "ask") {
      const token = limiter.start();
      if (token) calls.set(name, { token, at: Number(now) });
      out.push(`${name} ${token ? "sent" : "refused"}`);
    } else if (calls.has(name)) {
      const { token, at } = calls.get(name);
      calls.delete(name);
      limiter.done(token, Number(now) - at);
    }
  }
  console.log(out.join("\n"));
}

main();
