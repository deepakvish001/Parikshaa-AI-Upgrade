/** The writer of the logs as { batch, wait_ms, writers }, or null when no design holds every need. */
function plan(need) {
  // TODO: work the design out from need
  return { batch: 1, wait_ms: 0, writers: 1 };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** What the writer does in each row of the day with this design. The numbers are exact fractions. */
function simulate(need, { batch, wait_ms, writers }) {
  const larger = (a, b) => (a.below(b) ? b : a);
  let [delay, busy, writes] = [new Frac(0), new Frac(0), new Frac(0)];
  let biggest = 0;
  for (const [rate, count] of need.hours) {
    const n = Math.min(batch, Math.floor((rate * wait_ms) / 1000) + 1);
    const close = n === batch ? new Frac((batch - 1) * 1000, rate) : new Frac(wait_ms);
    const write = new Frac(n * need.log_us, 1000).plus(need.fixed_ms);
    delay = larger(delay, close.plus(write));
    busy = larger(busy, new Frac(rate, n).times(write).over(1000 * writers));
    writes = writes.plus(new Frac(count * 3600 * rate, n));
    biggest = Math.max(biggest, n);
  }

  const cost = writes.times(need.write_price).over(1000000).plus(writers * need.writer_price);
  return { delay, biggest, busy, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("batch", 1, 500) || !inside("wait_ms", 0, 5000) || !inside("writers", 1, 100)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["delay", m.delay.atMost(need.limit_ms)],
    ["lost", m.biggest <= need.max_lost],
    ["busy", m.busy.atMost(new Frac(80, 100))],
    ["cost", m.cost.atMost(need.budget)],
  ];
}

// An exact fraction: new Frac(1, 3).plus(x).atMost(y). Nothing is rounded; a plain whole number may stand for a fraction.
class Frac {
  constructor(top, bottom = 1) {
    let [a, b] = [BigInt(top), BigInt(bottom)];
    if (b < 0n) [a, b] = [-a, -b];
    let [x, y] = [a < 0n ? -a : a, b];
    while (y !== 0n) [x, y] = [y, x % y];
    this.top = a / x;
    this.bottom = b / x;
  }
  static of(n) { return n instanceof Frac ? n : new Frac(n); }
  plus(n) { const o = Frac.of(n); return new Frac(this.top * o.bottom + o.top * this.bottom, this.bottom * o.bottom); }
  minus(n) { const o = Frac.of(n); return new Frac(this.top * o.bottom - o.top * this.bottom, this.bottom * o.bottom); }
  times(n) { const o = Frac.of(n); return new Frac(this.top * o.top, this.bottom * o.bottom); }
  over(n) { const o = Frac.of(n); return new Frac(this.top * o.bottom, this.bottom * o.top); }
  below(n) { const o = Frac.of(n); return this.top * o.bottom < o.top * this.bottom; }
  atMost(n) { return !Frac.of(n).below(this); }
  /** The next whole number up, or this one. */
  up() { return Number(this.top / this.bottom + (this.top > 0n && this.top % this.bottom !== 0n ? 1n : 0n)); }
}

const [, ...cases] = require("fs").readFileSync(0, "utf8").trimEnd().split("\n");
for (const line of cases) {
  const need = JSON.parse(line);
  const design = plan(need);
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
