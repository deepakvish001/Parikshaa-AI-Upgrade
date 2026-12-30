/** The design to rent as { push, every, keep, edges, origins }, or null when no design holds every need. */
function plan(need) {
  // TODO: work the design out from need
  return { push: 0, every: 1, keep: 0, edges: 1, origins: 2 };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The seconds of the raid. Loads and rooms are operations a second of all servers together, as exact fractions. */
function simulate(need, { push, every, keep, edges, origins }) {
  const phones = need.viewers + need.joiners;
  const edgeRoom = new Frac(80 * edges * need.edge_ops, 100);
  const originRoom = new Frac(80 * (origins - 1) * need.origin_ops, 100);
  const cost = edges * need.edge_price + origins * need.origin_price;
  if (push) {
    const originLoad = new Frac(edges * need.answers * need.burst);
    const late = new Frac(phones * need.burst).over(edgeRoom);
    return { edgeOk: phones <= edges * need.edge_conns, originOk: originLoad.atMost(originRoom), late, cost };
  }

  const asked = new Frac(phones, every);
  const fetched = keep === 0 ? asked : new Frac(edges * need.answers, keep);
  const originLoad = fetched.below(asked) ? fetched : asked;
  return { edgeOk: asked.atMost(edgeRoom), originOk: originLoad.atMost(originRoom), late: new Frac(every + keep), cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { push: [0, 1], every: [1, 60], keep: [0, 60], edges: [1, 500], origins: [2, 50] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["edge", m.edgeOk],
    ["origin", m.originOk],
    ["fresh", m.late.atMost(need.late_s)],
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
