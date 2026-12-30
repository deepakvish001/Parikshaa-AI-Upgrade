/** The design to rent as { servers, cache_gb }, or null when no design holds every need. */
function plan(need) {
  let best = null;
  let cheapest = Infinity;
  for (let gb = 0; gb <= 256; gb++) {
    const { misses, workMs } = simulate(need, { servers: 1, cache_gb: gb });
    if (!misses.atMost(need.db_limit)) continue;
    const servers = workMs.over(2800).up(); // 70% of 4000 ms
    const cost = servers * need.server_price + gb * need.gb_price;
    if (servers <= 200 && cost < cheapest) [cheapest, best] = [cost, { servers, cache_gb: gb }];
  }
  return cheapest > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** One second of the catalogue at its peak. The numbers are exact fractions. */
function simulate(need, { servers, cache_gb }) {
  let room = cache_gb * need.titles_per_gb; // titles that still fit in the cache
  let hits = new Frac(0);
  let readsAll = 0;
  for (const [titles, reads] of need.shelves) {
    const cached = Math.min(room, titles);
    hits = hits.plus(new Frac(reads * cached, titles));
    room -= cached;
    readsAll += reads;
  }
  const misses = new Frac(readsAll).minus(hits);
  const workMs = hits.times(need.hit_ms).plus(misses.times(need.miss_ms));
  const busy = workMs.over(servers * 4000);
  return { hits, misses, workMs, busy, cost: servers * need.server_price + cache_gb * need.gb_price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 2 || !inside("servers", 1, 200) || !inside("cache_gb", 0, 256)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["servers", m.busy.atMost(new Frac(70, 100))],
    ["database", m.misses.atMost(need.db_limit)],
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
