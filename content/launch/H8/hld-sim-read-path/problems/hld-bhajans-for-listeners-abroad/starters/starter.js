/** The design to rent as { near_cdn, far_cdn, servers }, or null when no design holds every need. */
function plan(need) {
  // TODO: work the design out from need
  return { near_cdn: 0, far_cdn: 0, servers: 1 };
}

// ---- The simulator. The judge runs your design in the same one. ----
/** One second of the archive at its peak. The numbers are exact fractions. */
function simulate(need, { near_cdn, far_cdn, servers }) {
  let atOrigin = new Frac(0);
  let cost = new Frac(servers * need.server_price);
  const parts = [];
  for (const [region, tenths] of [[need.near, near_cdn], [need.far, far_cdn]]) {
    const share = new Frac(tenths, 10);
    const goOn = new Frac(1).minus(share.times(need.hit_percent).over(100)); // the part of the requests that reaches the origin
    atOrigin = atOrigin.plus(goOn.times(region.rps));
    cost = cost.plus(share.times(region.rps * region.cdn_price).over(1000));
    parts.push([region, share, goOn]);
  }

  const busy = atOrigin.over(servers * need.server_rps);
  let [nearMs, farMs] = [null, null]; // the origin cannot keep up
  if (busy.below(1)) {
    const wait = new Frac(need.serve_ms).over(new Frac(1).minus(busy));
    [nearMs, farMs] = parts.map(([region, share, goOn]) => share.times(region.edge_ms).plus(goOn.times(wait.plus(region.origin_ms))));
  }

  return { atOrigin, busy, nearMs, farMs, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 3 || !inside("near_cdn", 0, 10) || !inside("far_cdn", 0, 10) || !inside("servers", 1, 200)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["origin", m.busy.atMost(new Frac(70, 100))],
    ["near_time", m.nearMs !== null && m.nearMs.atMost(need.near_limit_ms)],
    ["far_time", m.farMs !== null && m.farMs.atMost(need.far_limit_ms)],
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
