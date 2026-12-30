/** The plan to follow as { now, later, split_year }, or null when no design holds every need. */
function plan(need) {
  const { years } = need;
  const end = fewest(need, years);
  if (end > 64) return null;
  // the plan without a split: the shards of the last year from the start
  let best = { now: end, later: end, split_year: years };
  let least = end * years;
  for (let split = 1; split < years; split++) {
    const gb = need.gb_first + (split - 1) * need.gb_year;
    for (let now = fewest(need, split); now <= 64; now++) {
      for (let later = end; later <= 64; later++) {
        const shardYears = now * split + later * (years - split);
        if (shardYears >= least) break;
        const both = lcm(now, later);
        if (gb * (both - Math.min(now, later)) <= need.move_gb * both) {
          [least, best] = [shardYears, { now, later, split_year: split }];
          break;
        }
      }
    }
  }
  return least * need.price <= need.budget ? best : null;
}

/** The fewest shards that carry the data and the lookups of this year. */
function fewest(need, year) {
  const gb = need.gb_first + (year - 1) * need.gb_year;
  const rps = need.rps_first + (year - 1) * need.rps_year;
  return Math.max(Math.ceil((gb * 100) / (80 * need.shard_gb)), Math.ceil((rps * 100) / (70 * need.shard_rps)));
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The fullest and the busiest shard of all years, the data moved and the price. Exact fractions. */
function simulate(need, { now, later, split_year }) {
  const larger = (a, b) => (a.below(b) ? b : a);
  let [diskUsed, rpsUsed, movedGb] = [new Frac(0), new Frac(0), new Frac(0)];
  let cost = 0;
  for (let year = 1; year <= need.years; year++) {
    const gb = need.gb_first + (year - 1) * need.gb_year;
    const rps = need.rps_first + (year - 1) * need.rps_year;
    const shards = year <= split_year ? now : later;
    diskUsed = larger(diskUsed, new Frac(gb, shards * need.shard_gb));
    rpsUsed = larger(rpsUsed, new Frac(rps, shards * need.shard_rps));
    cost += shards * need.price;
    if (year === split_year && year < need.years) movedGb = new Frac(1).minus(new Frac(Math.min(now, later), lcm(now, later))).times(gb);
  }
  return { diskUsed, rpsUsed, movedGb, cost };
}

/** The least common multiple of two whole numbers from 1. */
function lcm(a, b) {
  let [x, y] = [a, b];
  while (y !== 0) [x, y] = [y, x % y];
  return (a / x) * b;
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 3 || !inside("now", 1, 64) || !inside("later", 1, 64) || !inside("split_year", 1, 10)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["size", m.diskUsed.atMost(new Frac(80, 100))],
    ["load", m.rpsUsed.atMost(new Frac(70, 100))],
    ["moved", m.movedGb.atMost(need.move_gb)],
    ["cost", m.cost <= need.budget],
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
  console.log(JSON.stringify(design).replace(/[:,]/g, "$& "));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
