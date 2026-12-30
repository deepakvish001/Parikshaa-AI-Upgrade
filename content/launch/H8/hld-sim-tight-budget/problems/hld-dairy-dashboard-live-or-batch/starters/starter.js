const PERIODS = [0, 10, 60, 1440]; // minutes, by mode; 0 is live

/** The design to rent as { f1, f2, f3, f4, f5, batch_workers, live_workers }, or null when no design holds every need. */
function plan(need) {
  // TODO: choose a mode for each feature, then the workers
  return { f1: 0, f2: 0, f3: 0, f4: 0, f5: 0, batch_workers: 0, live_workers: 1 };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The midnight runs, the live load and the cost of a day. */
function simulate(need, design) {
  const runs = []; // of the batch features, at midnight; end: worker-seconds until this run ends
  let [work, events, lateSlips] = [0, 0, false];
  let cost = design.batch_workers * need.batch_price + design.live_workers * need.live_price;
  for (const [i, f] of need.features.entries()) {
    const period = PERIODS[design[`f${i + 1}`]];
    if (period === 0) {
      events += f.events;
      lateSlips ||= f.exact === 1;
      continue;
    }

    work += f.scan_s;
    runs.push({ period, stale: f.stale_min, end: work });
    cost += (1440 / period) * f.run_price;
  }

  if (runs.length < 5) cost += need.stream_price;
  return { runs, work, events, lateSlips, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { f1: [0, 3], f2: [0, 3], f3: [0, 3], f4: [0, 3], f5: [0, 3], batch_workers: [0, 200], live_workers: [0, 200] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  const batch = design.batch_workers;
  const shortest = m.runs.length > 0 ? Math.min(...m.runs.map((run) => run.period)) : 0;
  const some = batch > 0 || m.runs.length === 0;
  // a run ends after work / batch seconds: both sides are multiplied by batch, so all numbers stay whole
  return [
    ["fresh", some && m.runs.every(({ period, stale, end }) => end <= (stale - period) * 60 * batch)],
    ["done", some && m.work <= shortest * 60 * batch],
    ["live", m.events * 100 <= 70 * design.live_workers * need.worker_eps],
    ["exact", !m.lateSlips],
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
