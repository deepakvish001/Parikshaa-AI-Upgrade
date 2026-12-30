/** The design to rent as { servers, cache_gb, replicas }, or null when no design holds every need. */
function plan(need) {
  const load = need.reads + need.writes;
  const servers = Math.ceil((load * 100) / (70 * need.server_rps));
  let best = null;
  let price = Infinity;
  for (const [gb] of need.hits) {
    for (let replicas = 0; replicas <= 50; replicas++) {
      const design = { servers, cache_gb: gb, replicas };
      const held = Object.fromEntries(report(need, design));
      if (held.database && held.read_time) {
        const { cost } = simulate(need, design);
        if (cost < price) [price, best] = [cost, design];
        break;
      }
    }
  }
  return price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** What the site does at its peak with this design. The numbers are exact fractions. */
function simulate(need, { servers, cache_gb, replicas }) {
  const hit = Math.max(...need.hits.filter(([gb]) => gb <= cache_gb).map(([, percent]) => percent));
  const fromDb = new Frac(need.reads * (100 - hit), 100);
  const serverBusy = new Frac(need.reads + need.writes, servers * need.server_rps);
  const dbBusy = fromDb.over(Math.max(1, replicas)).plus(need.writes).over(need.db_rps);
  // null: the database cannot keep up
  const readMs = dbBusy.below(1) ? fromDb.times(need.db_ms).over(new Frac(1).minus(dbBusy)).over(need.reads).plus(2) : null;
  const cost = servers * need.server_price + cache_gb * need.gb_price + replicas * need.replica_price;
  return { serverBusy, dbBusy, readMs, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 3 || !inside("servers", 1, 500) || !inside("cache_gb", 0, 512) || !inside("replicas", 0, 50)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["servers", m.serverBusy.atMost(new Frac(70, 100))],
    ["database", m.dbBusy.atMost(new Frac(80, 100))],
    ["read_time", m.readMs !== null && m.readMs.atMost(need.limit_ms)],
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
