/** a / b rounded up. */
const up = (a, b) => Math.ceil(a / b);

/** The whole new design as { servers, pool, cache_s, replicas, cores }, or null when no change of at most three numbers holds every need. */
function mend(need) {
  // TODO: change at most three numbers of the old design
  return { ...need.design };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The minute in which booking opens. The numbers are exact fractions. */
function simulate(need, design) {
  const { servers, pool, cache_s, replicas, cores } = design;
  let reads = new Frac(need.views);
  if (cache_s > 0) {
    const refills = new Frac(servers * need.pages, cache_s);
    if (refills.atMost(reads)) reads = refills;
  }

  const bookingWork = need.bookings * need.write_ms;
  // the machines with the reads are the busiest: the replicas, or the primary when it is alone
  const work = reads.times(need.read_ms).over(Math.max(1, replicas)).plus(bookingWork);
  return {
    serverBusy: new Frac(need.views + need.bookings, servers * need.server_rps),
    open: servers * pool,
    allowed: cores * need.core_conns,
    poolBusy: new Frac(bookingWork, 1000 * servers * pool),
    dbBusy: work.over(1000 * cores),
    cost: servers * need.server_price + (1 + replicas) * cores * cores * need.core_price,
    changes: Object.keys(design).filter((name) => design[name] !== need.design[name]).length,
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { servers: [1, 60], pool: [1, 50], cache_s: [0, need.fresh_s], replicas: [0, 8], cores: [1, 64] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 5 || !Object.entries(limits).every(inside)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["servers", m.serverBusy.atMost(new Frac(75, 100))],
    ["connections", m.open <= m.allowed && m.poolBusy.atMost(new Frac(80, 100))],
    ["database", m.dbBusy.atMost(new Frac(70, 100))],
    ["cost", m.cost <= need.budget],
    ["changes", m.changes <= 3],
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
  const design = mend(need);
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
