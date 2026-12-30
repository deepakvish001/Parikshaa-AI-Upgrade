/** The design to rent as { servers, workers }, or null when no design holds every need. */
function plan(need) {
  let mostBusy = new Frac(1).minus(new Frac(need.member_ms, need.member_limit_ms));
  if (!mostBusy.atMost(new Frac(70, 100))) mostBusy = new Frac(70, 100);
  if (mostBusy.atMost(0)) return null;
  let best = null;
  for (let workers = 1; workers <= Math.min(64, Math.floor(need.ram_mb / need.worker_mb)); workers++) {
    const one = simulate(need, { servers: 1, workers });
    if (!one.queries.atMost(need.db_limit)) continue;
    const servers = one.busy.over(mostBusy).up();
    if (best === null || servers < best.servers) best = { servers, workers };
  }
  return best === null || best.servers > 200 || best.servers * need.server_price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** One second of the site at its peak. The numbers are exact fractions. */
function simulate(need, { servers, workers }) {
  const usedMb = workers * need.worker_mb;
  const free = Math.max(0, need.ram_mb - usedMb);
  const percent = Math.max(...need.hits.filter(([mb]) => mb <= free).map(([, percent]) => percent));
  const hits = new Frac(need.public * percent, 100);
  const misses = new Frac(need.public).minus(hits);
  const workMs = hits.times(need.hit_ms).plus(misses.times(need.miss_ms)).plus(need.members * need.member_ms);
  const busy = workMs.over(servers * workers * 1000);
  const memberMs = busy.below(1) ? new Frac(need.member_ms).over(new Frac(1).minus(busy)) : null; // null: they wait for ever
  const queries = misses.plus(need.members * need.member_queries);
  return { usedMb, busy, queries, memberMs, cost: servers * need.server_price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 2 || !inside("servers", 1, 200) || !inside("workers", 1, 64)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["memory", m.usedMb <= need.ram_mb],
    ["workers", m.busy.atMost(new Frac(70, 100))],
    ["database", m.queries.atMost(need.db_limit)],
    ["member_time", m.memberMs !== null && m.memberMs.atMost(need.member_limit_ms)],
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
