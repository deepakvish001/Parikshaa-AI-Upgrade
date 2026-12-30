/** The design to use as { hot_days, warm_days }, or null when no design holds every need. */
function plan(need) {
  // TODO: work the design out from need
  return { hot_days: 1, warm_days: 0 };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** One normal day: which age lies where, who reads it, and the bill of a month. */
function simulate(need, { hot_days, warm_days }) {
  const days = [0, 0, 0]; // hot, warm, cold
  const reads = [0, 0, 0];
  for (let age = 0; age < need.keep_days; age++) {
    const tier = age < hot_days ? 0 : age < hot_days + warm_days ? 1 : 2;
    days[tier] += 1;
    reads[tier] += need.reads.filter(([start]) => start <= age).at(-1)[1];
  }

  const billed = [days[0], days[1] > 0 ? Math.max(days[1], need.warm_min) : 0, days[2]];
  const sum = (of) => of(0) + of(1) + of(2);
  const all = sum((tier) => reads[tier]);
  return {
    hotGb: need.gb_day * days[0],
    hotShare: new Frac(reads[0], all),
    meanMs: new Frac(sum((tier) => reads[tier] * need.read_ms[tier]), all),
    cost: sum((tier) => need.gb_day * billed[tier] * need.price[tier] + 30 * reads[tier] * need.fee[tier]),
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 2 || !inside("hot_days", 0, 180) || !inside("warm_days", 0, 180)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["room", m.hotGb <= need.hot_room],
    ["hot_reads", new Frac(need.hot_percent, 100).atMost(m.hotShare)],
    ["read_time", m.meanMs.atMost(need.limit_ms)],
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
