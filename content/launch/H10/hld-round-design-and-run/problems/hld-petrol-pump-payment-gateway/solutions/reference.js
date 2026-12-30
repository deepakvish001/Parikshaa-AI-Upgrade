/** The design to rent as { zones, servers, timeout_ms, tries }, or null when no design holds every need. */
function plan(need) {
  let best = null;
  let price = need.budget + 1;
  for (const [timeout_ms] of need.answers) {
    for (let tries = 1; tries <= 5; tries++) {
      for (let zones = 2; zones <= 4; zones++) {
        // with one server in each zone: how busy are its workers?
        const one = { zones, servers: 1, timeout_ms, tries };
        const held = Object.fromEntries(report(need, one));
        if (!held.paid || !held.wait || !held.bank) continue;
        const servers = simulate(need, one).workerBusy.times(new Frac(100, 70)).up();
        const cost = zones * (need.zone_price + servers * need.server_price);
        if (servers <= 100 && cost < price) [price, best] = [cost, { ...one, servers }];
      }
    }
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The gateway at its peak with one zone down. The numbers are exact fractions; a busy of null means that no zone is left. */
function simulate(need, { zones, servers, timeout_ms, tries }) {
  let [held, answered] = [0, 0];
  for (const [ms, percent] of need.answers) {
    if (ms > timeout_ms) continue;
    held += (percent - answered) * ms;
    answered = percent;
  }
  const cut = new Frac(100 - answered, 100);
  const callMs = new Frac(held, 100).plus(cut.times(timeout_ms));
  let [calls, failed] = [new Frac(0), new Frac(1)];
  for (let k = 0; k < tries; k++) [calls, failed] = [calls.plus(failed), failed.times(cut)];
  const copy = (zones - 1) * need.copy_ms;
  const busy = calls.times(callMs).plus(copy).times(new Frac(need.payments, 1000));
  const left = (zones - 1) * servers * need.workers;
  return {
    paid: new Frac(1).minus(failed),
    waitMs: copy + tries * timeout_ms + (tries - 1) * need.gap_ms,
    bankCalls: calls.times(need.payments),
    workerBusy: left > 0 ? busy.over(left) : null,
    cost: zones * (need.zone_price + servers * need.server_price),
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { zones: [1, 4], servers: [1, 100], timeout_ms: [100, 5000], tries: [1, 5] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 4 || !Object.entries(limits).every(inside) || design.timeout_ms % 100 !== 0) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["paid", new Frac(need.paid_of_10000, 10000).atMost(m.paid)],
    ["wait", m.waitMs <= need.wait_ms],
    ["bank", m.bankCalls.atMost(need.bank_calls)],
    ["workers", m.workerBusy !== null && m.workerBusy.atMost(new Frac(70, 100))],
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
