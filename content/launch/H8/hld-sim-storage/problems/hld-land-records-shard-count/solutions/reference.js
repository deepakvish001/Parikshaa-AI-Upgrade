/** The design to rent as { machine, shards }, or null when no design holds every need. */
function plan(need) {
  const data = need.gb_now + need.gb_year * need.years;
  let best = null;
  let cheapest = Infinity;
  for (const [machine, [gb, writes, price]] of need.machines.entries()) {
    const forSize = fewest(data, need.big_percent, gb * 75);
    const forWrites = fewest(need.writes, need.hot_percent, writes * 60);
    const design = { machine, shards: Math.max(forSize, forWrites) };
    const cost = design.shards * price;
    if (cost < cheapest && report(need, design).every(([, ok]) => ok)) [cheapest, best] = [cost, design];
  }
  return best;
}

/** The fewest shards for a total when a shard has `room` hundredths and the fullest one gets `percent` of a share. */
function fewest(total, percent, room) {
  return total * 100 <= room ? 1 : Math.max(2, Math.ceil((total * percent) / room));
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The largest and the busiest shard, the owner search and the price. The numbers are exact fractions. */
function simulate(need, { machine, shards }) {
  const [gb, writes, price] = need.machines[machine];
  const [big, hot] = shards > 1 ? [need.big_percent, need.hot_percent] : [100, 100];
  const grown = need.gb_now + need.gb_year * need.years;
  return {
    diskUsed: new Frac(grown * big, 100 * shards * gb),
    writesUsed: new Frac(need.writes * hot, 100 * shards * writes),
    searchMs: need.find_ms + need.ask_ms * shards,
    cost: shards * price,
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 2 || !inside("machine", 0, need.machines.length - 1) || !inside("shards", 1, 200)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["size", m.diskUsed.atMost(new Frac(75, 100))],
    ["writes", m.writesUsed.atMost(new Frac(60, 100))],
    ["search", m.searchMs <= need.limit_ms],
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
