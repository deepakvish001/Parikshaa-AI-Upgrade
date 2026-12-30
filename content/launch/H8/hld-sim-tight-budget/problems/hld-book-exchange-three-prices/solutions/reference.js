/** The design to rent as { size, replicas, cache_gb }, or null when no design holds every need. */
function plan(need) {
  let best = null;
  let price = Infinity;
  for (const size of need.machines.keys()) {
    for (const [gb] of need.hits) {
      for (let replicas = 0; replicas <= 20; replicas++) {
        const design = { size, replicas, cache_gb: gb };
        const held = Object.fromEntries(report(need, design));
        if (held.database && held.read_time && held.lag) {
          const { cost } = simulate(need, design);
          if (cost < price) [price, best] = [cost, design];
          break;
        }
      }
    }
  }
  return price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** What the database does at the peak with this design. The numbers are exact fractions. */
function simulate(need, { size, replicas, cache_gb }) {
  const [units, price] = need.machines[size];
  const copies = 1 + replicas;
  const hit = Math.max(...need.hits.filter(([gb]) => gb <= cache_gb).map(([, percent]) => percent));
  const fromDb = new Frac(need.pages * (100 - hit), 100); // pages the cache does not answer
  const writes = need.writes * need.write_units;
  const busy = fromDb.plus(need.searches * need.search_units).over(copies).plus(writes).over(units);
  let readMs = null; // the copies cannot keep up
  if (busy.below(1)) {
    const slow = new Frac(need.db_ms).over(new Frac(1).minus(busy));
    readMs = fromDb.plus(need.searches).times(slow).over(need.pages + need.searches).plus(1);
  }
  let lagMs = new Frac(0);
  if (copies > 1) lagMs = writes < units ? new Frac(need.apply_ms * units, units - writes) : null;
  return { busy, readMs, lagMs, cost: copies * price + cache_gb * need.gb_price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { size: [0, need.machines.length - 1], replicas: [0, 20], cache_gb: [0, 512] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["database", m.busy.atMost(new Frac(75, 100))],
    ["read_time", m.readMs !== null && m.readMs.atMost(need.limit_ms)],
    ["lag", m.lagMs !== null && m.lagMs.atMost(need.lag_limit_ms)],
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
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
