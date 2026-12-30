/** The design to rent as { push, every, keep, edges, origins }, or null when no design holds every need. */
function plan(need) {
  const phones = need.viewers + need.joiners;
  const edgePower = new Frac(80 * need.edge_ops, 100);
  const originPower = new Frac(80 * need.origin_ops, 100);
  let best = null;
  let price = need.budget + 1;
  const consider = (push, every, keep, edges, originLoad) => {
    const origins = 1 + originLoad.over(originPower).up();
    const cost = edges * need.edge_price + origins * need.origin_price;
    if (edges <= 500 && origins <= 50 && cost < price) [price, best] = [cost, { push, every, keep, edges, origins }];
  };
  // push: the whole burst sent in time, and a connection for each phone
  const senders = new Frac(phones * need.burst, need.late_s).over(edgePower).up();
  const edges = Math.max(senders, Math.ceil(phones / need.edge_conns));
  consider(1, 1, 0, edges, new Frac(edges * need.answers * need.burst));
  // poll: every split of the seconds that a score may be late
  for (let every = 1; every <= need.late_s; every++) {
    const keep = need.late_s - every;
    const asked = new Frac(phones, every);
    const servers = asked.over(edgePower).up();
    const fetched = keep > 0 ? new Frac(servers * need.answers, keep) : asked;
    consider(0, every, keep, servers, fetched.below(asked) ? fetched : asked);
  }
  return best;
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
