/** a / b rounded up. */
const up = (a, b) => Math.ceil(a / b);

/** The design to rent as { partitions, workers, batch, checkers, nodes }, or null when no design holds every need. */
function plan(need) {
  const { sensors, every_s: every } = need;
  const forRate = up(sensors, every * need.part_rps);
  const forDisk = up(sensors * 86400 * need.keep_days * 200, every * need.node_gb * 1e9);
  const enoughCheckers = up(sensors, every * need.check_rps);
  let best = null;
  let price = need.budget + 1;
  for (let batch = 1; batch <= 500; batch++) {
    const batchMs = need.call_ms + batch * need.row_ms;
    const workers = up(sensors * (need.away_s + need.catch_s) * batchMs, every * 1000 * batch * need.catch_s);
    const nodes = Math.max(forDisk, up(1000 * workers, batchMs * need.node_writes));
    // times sensors, so that nothing is divided
    const quick = 1000 * batch * workers * every + (batchMs + 1000 * need.sms_s) * sensors <= 10000 * sensors;
    if (!quick && 1 + need.sms_s > 10) continue;
    const checkers = quick ? 0 : enoughCheckers;
    const partitions = Math.max(forRate, workers, checkers);
    if (partitions > 200 || nodes > 100) continue;
    const design = { partitions, workers, batch, checkers, nodes };
    const { cost } = simulate(need, design);
    if (cost < price) [price, best] = [cost, design];
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The pipeline on a normal day, and while it clears the pile. The numbers are exact fractions. */
function simulate(need, { partitions, workers, batch, checkers, nodes }) {
  const r = new Frac(need.sensors, need.every_s);
  const batchMs = need.call_ms + batch * need.row_ms;
  const batches = new Frac(1000 * workers, batchMs); // a second, when no worker pauses
  const seen = checkers > 0 ? new Frac(1) : new Frac(batch * workers).over(r).plus(new Frac(batchMs, 1000));
  return {
    partBusy: r.over(partitions * need.part_rps),
    alertS: seen.plus(need.sms_s),
    checkBusy: checkers > 0 ? r.over(checkers * need.check_rps) : new Frac(0),
    written: batches.times(batch * need.catch_s),
    toWrite: r.times(need.away_s + need.catch_s),
    writeBusy: batches.over(nodes * need.node_writes),
    diskBusy: r.times(86400 * need.keep_days * 200).over(nodes * need.node_gb * 1e9),
    cost: partitions * need.part_price + (workers + checkers) * need.worker_price + nodes * need.node_price,
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { partitions: [1, 200], workers: [1, 200], batch: [1, 500], checkers: [0, 200], nodes: [1, 100] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 5 || !Object.entries(limits).every(inside)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["queue", m.partBusy.atMost(1) && design.partitions >= Math.max(design.workers, design.checkers)],
    ["alerts", m.alertS.atMost(10) && m.checkBusy.atMost(1)],
    ["catch_up", m.toWrite.atMost(m.written)],
    ["store", m.writeBusy.atMost(1) && m.diskBusy.atMost(1)],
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
