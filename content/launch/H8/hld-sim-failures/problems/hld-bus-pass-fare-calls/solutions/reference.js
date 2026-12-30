/** The design to use as { timeout_s, tries, workers }, or null when no design holds every need. */
function plan(need) {
  const timeouts = new Set(Object.values(need.answers).flatMap((rows) => rows.map(([seconds]) => seconds)));
  let best = null;
  for (const timeout_s of timeouts) {
    for (let tries = 1; tries <= 6; tries++) {
      const hours = Object.values(simulate(need, { timeout_s, tries, workers: 1 }).hours);
      const workers = Math.max(1, ...hours.map((h) => h.busy.times(100).over(80).up()));
      if (workers > 5000 || (best !== null && workers >= best.workers)) continue;
      const design = { timeout_s, tries, workers };
      const held = Object.fromEntries(report(need, design));
      if (held.success && held.wait && held.office) best = design;
    }
  }
  return best === null || best.workers * need.worker_price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** Both hours with this design. Every value is an exact fraction. */
function simulate(need, { timeout_s, tries, workers }) {
  const hours = {};
  for (const [name, rows] of Object.entries(need.answers)) {
    const inTime = rows.filter(([seconds]) => seconds <= timeout_s);
    const fail = new Frac(100 - inTime.reduce((sum, [, percent]) => sum + percent, 0), 100);
    const held = fail.times(timeout_s).plus(new Frac(inTime.reduce((sum, [seconds, percent]) => sum + seconds * percent, 0), 100));
    let calls = new Frac(0); // the mean number of tries of one renewal
    let allFail = new Frac(1);
    for (let i = 0; i < tries; i++) {
      calls = calls.plus(allFail);
      allFail = allFail.times(fail);
    }
    const office = calls.times(need.renewals);
    hours[name] = { success: new Frac(1).minus(allFail), office, busy: office.times(held) };
  }
  return { hours, wait: tries * timeout_s, cost: workers * need.worker_price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("timeout_s", 1, 60) || !inside("tries", 1, 6) || !inside("workers", 1, 5000)) return [["design", false]];
  const m = simulate(need, design);
  const hours = Object.entries(m.hours);
  return [
    ["success", hours.every(([name, h]) => new Frac(need.success[name], 100).atMost(h.success))],
    ["wait", m.wait <= need.wait_s],
    ["office", hours.every(([, h]) => h.office.atMost(need.office_rps))],
    ["workers", hours.every(([, h]) => h.busy.atMost(new Frac(80 * design.workers, 100)))],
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
