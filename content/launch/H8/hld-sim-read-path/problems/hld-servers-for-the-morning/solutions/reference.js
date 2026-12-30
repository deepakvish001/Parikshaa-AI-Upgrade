/** The design to rent as { type, servers }, or null when no design holds every need. */
function plan(need) {
  const pages = need.pupils * need.pages;
  const seconds = need.minutes * 60;
  let best = null;
  let cheapest = Infinity;
  for (const [type, { rps, price }] of need.types.entries()) {
    const servers = Math.ceil((pages * 100) / (seconds * 70 * rps));
    const cost = servers * price;
    if (servers <= need.slots && cost < cheapest) [cheapest, best] = [cost, { type, servers }];
  }
  return cheapest > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The rush at 8 with this design. The numbers are exact fractions. */
function simulate(need, { type, servers }) {
  const { rps, price } = need.types[type];
  const load = new Frac(need.pupils * need.pages, need.minutes * 60);
  return { load, busy: load.over(servers * rps), cost: servers * price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 2 || !inside("type", 0, need.types.length - 1) || !inside("servers", 1, 100)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["busy", m.busy.atMost(new Frac(70, 100))],
    ["rack", design.servers <= need.slots],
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
