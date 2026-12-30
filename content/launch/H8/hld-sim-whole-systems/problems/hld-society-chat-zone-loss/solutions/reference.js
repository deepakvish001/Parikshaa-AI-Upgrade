/** The design to rent as { zones, kind, servers, stores, copies }, or null when no design holds every need. */
function plan(need) {
  const copies = need.safe + 1;
  let best = null;
  let price = Infinity;
  for (let zones = Math.max(2, copies); zones <= 5; zones++) {
    const left = zones - 1;
    for (const [kind, [people, joins]] of need.kinds.entries()) {
      const room = Math.ceil(need.online / (left * people));
      const back = Math.ceil(need.online / (zones * left * joins * need.back_s));
      const servers = Math.max(room, back);
      const requests = need.messages * Math.min(copies, left) + left * servers * joins * need.history;
      const stores = Math.max(1, Math.ceil((requests * 100) / (80 * left * need.store_ops)));
      if (servers > 100 || stores > 100) continue;
      const design = { zones, kind, servers, stores, copies };
      const { cost } = simulate(need, design);
      if (cost < price) [price, best] = [cost, design];
    }
  }
  return price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The peak just after one zone has died. The numbers are exact. */
function simulate(need, { zones, kind, servers, stores, copies }) {
  const [people, joins, price] = need.kinds[kind];
  const left = zones - 1;
  const storm = left * servers * joins; // people let in each second
  const requests = need.messages * Math.min(copies, left) + storm * need.history;
  return {
    roomFor: left * servers * people,
    backAfter: new Frac(need.online, zones * storm),
    storeBusy: new Frac(requests, left * stores * need.store_ops),
    copiesLeft: copies - 1,
    cost: zones * (need.zone_price + servers * price + stores * need.store_price) + copies * need.copy_price,
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { zones: [2, 5], kind: [0, 2], servers: [1, 100], stores: [1, 100], copies: [1, 5] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["room", m.roomFor >= need.online],
    ["back", m.backAfter.atMost(need.back_s)],
    ["store", m.storeBusy.atMost(new Frac(80, 100))],
    ["safe", design.copies <= design.zones && m.copiesLeft >= need.safe],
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
