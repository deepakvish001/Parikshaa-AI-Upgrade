/** The design to use as { parts, readers, hold_ms, refresh_ms }, or null when no design holds every need. */
function plan(need) {
  // TODO: work the design out from need
  return { parts: 1, readers: 1, hold_ms: 0, refresh_ms: 1000 };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** What the parts, the screen and a crash look like in the final minute, in exact numbers. */
function simulate(need, { parts, readers, hold_ms, refresh_ms }) {
  const writes = hold_ms > 0 ? new Frac(need.servers * 1000, hold_ms) : new Frac(need.votes);
  const writeBusy = writes.over(parts).times(need.write_ms);
  const readBusy = new Frac(1000 * need.read_ms, refresh_ms);
  const roundMs = Math.ceil(parts / readers) * need.read_ms;
  return {
    busyMs: writeBusy.plus(readBusy),
    ageMs: hold_ms + refresh_ms + roundMs,
    lost: new Frac(need.votes * hold_ms, 1000 * need.servers),
    cost: parts * need.part_price + readers * need.reader_price,
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 4) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const good = inside("parts", 1, 100) && inside("readers", 1, 20) && inside("hold_ms", 0, 5000) && inside("refresh_ms", 100, 10000);
  if (!good || design.hold_ms % 100 !== 0 || design.refresh_ms % 100 !== 0) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["busy", m.busyMs.atMost(700)],
    ["age", m.ageMs <= need.max_age_ms],
    ["loss", m.lost.atMost(need.max_loss)],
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
