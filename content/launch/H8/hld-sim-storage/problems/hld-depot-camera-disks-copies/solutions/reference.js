/** The design to buy as { type, disks, copies }, or null when no design holds every need. */
function plan(need) {
  const data = need.cameras * need.gb_day * 365 * need.years;
  let best = null;
  let cheapest = Infinity;
  for (const [type, [tb, price]] of need.types.entries()) {
    for (let copies = 1; copies <= 4; copies++) {
      const disks = Math.max(copies, Math.ceil((data * copies * 100) / (tb * 1000 * 80)));
      const design = { type, disks, copies };
      if (disks * price < cheapest && report(need, design).every(([, ok]) => ok)) [cheapest, best] = [disks * price, design];
    }
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** What this store holds, how safe it is and what it costs. The numbers are exact fractions. */
function simulate(need, { type, disks, copies }) {
  const [tb, price, failPercent] = need.types[type];
  const data = need.cameras * need.gb_day * 365 * need.years;
  const p = new Frac(failPercent, 100);
  const hours = new Frac(tb * 1000, need.rebuild_gb);
  let loss = p.times(copies);
  for (let other = 1; other < copies; other++) loss = loss.times(p.times(hours).over(8760));
  return { filled: new Frac(data * copies, disks * tb * 1000), loss, cost: disks * price };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 3 || !inside("type", 0, need.types.length - 1) || !inside("disks", 1, 1000) || !inside("copies", 1, 4)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["space", m.filled.atMost(new Frac(80, 100))],
    ["apart", design.disks >= design.copies],
    ["loss", m.loss.atMost(new Frac(1, need.loss_one_in))],
    ["rack", design.disks <= need.slots],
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
