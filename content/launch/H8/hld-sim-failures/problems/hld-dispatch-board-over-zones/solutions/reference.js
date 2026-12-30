/** The servers in each zone as { a, b, c }, or null when no design holds every need. */
function plan(need) {
  const whole = Math.ceil((need.calls * 100) / (50 * need.server_rps));
  const left = Math.ceil((need.calls * 100) / (85 * need.server_rps));
  const [lateA, lateB, lateC] = ZONES.map((z) => need.ms[z] - need.limit_ms);
  let best = null;
  let lowest = need.budget + 1;
  for (let a = 0; a <= 40; a++) {
    for (let b = 0; b <= 40; b++) {
      if (a + b < left) continue;
      let c = Math.max(0, whole - a - b, left - a, left - b);
      const over = a * lateA + b * lateB;
      if (over + c * lateC > 0) {
        if (lateC >= 0) continue;
        c = Math.ceil(over / -lateC); // so many quick servers bring the mean down
      }
      if (c > 40) continue;
      const design = { a, b, c };
      const { cost } = simulate(need, design);
      if (cost < lowest) [lowest, best] = [cost, design];
    }
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
const ZONES = ["a", "b", "c"];

/** The dispatch board at its peak: all zones up, and then with each zone lost in turn. */
function simulate(need, design) {
  const total = (value) => ZONES.reduce((sum, z) => sum + value(z), 0);
  const whole = total((z) => design[z]);
  const busy = (servers) => (servers > 0 ? new Frac(need.calls, servers * need.server_rps) : null); // null: nobody is left
  return {
    normal: busy(whole),
    lost: ZONES.map((z) => busy(whole - design[z])),
    answerMs: whole > 0 ? new Frac(total((z) => design[z] * need.ms[z]), whole) : null,
    cost: total((z) => design[z] * need.price[z] + (design[z] > 0 ? need.zone_fee : 0)),
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  if (!ZONES.every((z) => Number.isInteger(design[z]) && 0 <= design[z] && design[z] <= 40)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["normal", m.normal !== null && m.normal.atMost(new Frac(50, 100))],
    ["zone_lost", m.lost.every((busy) => busy !== null && busy.atMost(new Frac(85, 100)))],
    ["answer_ms", m.answerMs !== null && m.answerMs.atMost(need.limit_ms)],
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
