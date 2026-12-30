/** The design to rent as { machine, replicas, batch_ms }, or null when no design holds every need. */
function plan(need) {
  // TODO: work the design out from need
  return { machine: 0, replicas: 1, batch_ms: 100 };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** How busy both kinds of machine are, how far behind a replica is, and the price. Exact fractions. */
function simulate(need, { machine, replicas, batch_ms }) {
  const [units, price] = need.machines[machine];
  const writeWork = need.writes * need.write_units;
  const batchWork = new Frac(need.batch_units * 1000, batch_ms);
  const primaryBusy = new Frac(need.desk + writeWork, units);
  const replicaBusy = new Frac(need.lookups, replicas).plus(writeWork).plus(batchWork).over(units);
  // null: the replica never catches up
  const behindMs = replicaBusy.below(1) ? new Frac(need.apply_ms).over(new Frac(1).minus(replicaBusy)).plus(batch_ms) : null;
  return { primaryBusy, replicaBusy, behindMs, cost: (1 + replicas) * price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 3 || !inside("machine", 0, need.machines.length - 1) || !inside("replicas", 1, 60) || !inside("batch_ms", 1, 500)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["primary", m.primaryBusy.atMost(new Frac(70, 100))],
    ["replicas", m.replicaBusy.atMost(new Frac(80, 100))],
    ["behind", m.behindMs !== null && m.behindMs.atMost(need.limit_ms)],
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
