/** The servers and their check as { servers, interval_s, timeout_s, threshold }, or null when no design holds every need. */
function plan(need) {
  let best = null;
  let lowest = new Frac(need.budget);
  for (const [timeout_s] of need.misses) {
    for (let interval_s = 1; interval_s <= 30; interval_s++) {
      // room for requests on a server, in units of 1 / (100 * interval_s)
      const room = 70 * need.server_rps * interval_s - 100 * need.lanes;
      if (room <= 0) continue;
      for (let threshold = 1; threshold <= 8; threshold++) {
        const notice = interval_s * threshold + timeout_s;
        const byLoad = 1 + Math.ceil((need.rate * 100 * interval_s) / room);
        const byLoss = Math.ceil((need.rate * notice) / need.lost_limit);
        const servers = Math.max(2, byLoad, byLoss);
        if (servers > 200) continue;
        const design = { servers, interval_s, timeout_s, threshold };
        const m = simulate(need, design);
        if (m.alarms.atMost(need.alarms_a_day) && m.cost.atMost(lowest)) [lowest, best] = [m.cost, design];
      }
    }
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The plaza's servers with this design. Every value is an exact fraction. */
function simulate(need, { servers, interval_s, timeout_s, threshold }) {
  const [, perThousand] = need.misses.filter(([seconds]) => seconds <= timeout_s).at(-1);
  const notice = interval_s * threshold + timeout_s; // it dies just after a good check
  const lost = new Frac(need.rate * notice, servers);
  const checks = new Frac(need.lanes, interval_s); // a second, on each server
  const allMiss = new Frac(BigInt(perThousand) ** BigInt(threshold), 1000n ** BigInt(threshold));
  const alarms = checks.times(servers * 86400).times(allMiss);
  const load = new Frac(need.rate, servers - 1).plus(checks);
  const cost = checks.times(need.check_price).plus(need.server_price).times(servers);
  return { notice, lost, alarms, load, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 4) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("servers", 2, 200) || !inside("interval_s", 1, 30) || !inside("timeout_s", 1, 10) || !inside("threshold", 1, 8)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["lost", m.lost.atMost(need.lost_limit)],
    ["alarms", m.alarms.atMost(need.alarms_a_day)],
    ["load", m.load.atMost(new Frac(70 * need.server_rps, 100))],
    ["cost", m.cost.atMost(need.budget)],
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
