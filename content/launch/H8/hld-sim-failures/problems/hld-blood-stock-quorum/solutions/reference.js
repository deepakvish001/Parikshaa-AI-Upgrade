const SITES = ["a", "b", "c", "d", "e", "f"];

/** The copies and the quorums as { a, b, c, d, e, f, write, read }, or null when no design holds every need. */
function plan(need) {
  let best = null;
  let lowest = need.budget + 1;
  for (let code = 1; code < 3 ** 6; code++) {
    const spread = Object.fromEntries(SITES.map((site, i) => [site, Math.floor(code / 3 ** i) % 3]));
    const cost = SITES.reduce((sum, site) => sum + spread[site] * need.price[site], 0);
    if (cost >= lowest) continue;
    const times = waits(need, spread);
    const copies = times.length;
    const alive = fewest(need, spread);
    for (let write = Math.floor(copies / 2) + 1; write <= alive; write++) {
      const read = copies + 1 - write;
      const light = need.reads * read <= (need.copy_rps - need.writes) * copies;
      if (read <= alive && light && times[write - 1] <= need.limit_ms) {
        lowest = cost;
        best = { ...spread, write, read };
        break;
      }
    }
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The answer times of all copies, rising. */
function waits(need, design) {
  return SITES.flatMap((site) => Array(design[site]).fill(need.ms[site])).sort((x, y) => x - y);
}

/** The copies alive in the worst failure. */
function fewest(need, design) {
  const alive = (down) => SITES.reduce((sum, site) => sum + (down.includes(site) ? 0 : design[site]), 0);
  return Math.min(alive([]), ...need.failures.map(alive));
}

/** The ledger with this design: copies left in the worst failure, load of a copy, wait of a write, price. */
function simulate(need, design) {
  const times = waits(need, design);
  const copies = times.length;
  const load = copies > 0 ? new Frac(need.reads * design.read, copies).plus(need.writes) : null;
  const writeMs = design.write <= copies ? times[design.write - 1] : null; // null: it would wait for a copy that does not exist
  const cost = SITES.reduce((sum, site) => sum + design[site] * need.price[site], 0);
  return { copies, fewest: fewest(need, design), load, writeMs, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 8) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!SITES.every((site) => inside(site, 0, 2)) || !inside("write", 1, 12) || !inside("read", 1, 12)) return [["design", false]];
  const m = simulate(need, design);
  const { write, read } = design;
  return [
    ["fresh", write + read > m.copies && 2 * write > m.copies],
    ["live", m.fewest >= write && m.fewest >= read],
    ["load", m.load !== null && m.load.atMost(need.copy_rps)],
    ["write_ms", m.writeMs !== null && m.writeMs <= need.limit_ms],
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
