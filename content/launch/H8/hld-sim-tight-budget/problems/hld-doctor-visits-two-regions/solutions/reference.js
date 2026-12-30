/** The fewest servers with which this region serves the groups sent to it in time, or null when no number does. */
function serversFor(need, home, cdn, region, sent) {
  let load = 0;
  let most = new Frac(70, 100);
  for (const [i, g] of need.groups.entries()) {
    if (sent[i] !== region) continue;
    load += g.visits * (need.calls + (cdn ? 0 : need.files));
    const trip = region ? g.south : g.north;
    let left = g.limit_ms - need.call_trips * trip - need.file_trips * (cdn ? g.edge : trip);
    if (region !== home) left -= need.home_trips * need.between_ms;
    if (left <= need.work_ms) return null;
    const busy = new Frac(left - need.work_ms, left);
    if (busy.below(most)) most = busy;
  }
  const count = new Frac(load).over(most.times(need.server_rps)).up();
  return count <= 100 ? count : null;
}

/** The design to rent as { home, cdn, north, south, group_1, group_2, group_3 }, or null when no design holds every need. */
function plan(need) {
  let best = null;
  let price = Infinity;
  for (let bits = 0; bits < 32; bits++) {
    const [home, cdn, ...sent] = [0, 1, 2, 3, 4].map((k) => (bits >> k) & 1);
    const [north, south] = [0, 1].map((region) => serversFor(need, home, cdn, region, sent));
    if (north === null || south === null) continue;
    const design = { home, cdn, north, south, group_1: sent[0], group_2: sent[1], group_3: sent[2] };
    const { cost } = simulate(need, design);
    if (cost < price) [price, best] = [cost, design];
  }
  return price <= need.budget ? best : null;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** How busy each region is, the time of a visit of each group (null: not served) and the cost. */
function simulate(need, { home, cdn, north, south, group_1, group_2, group_3 }) {
  const servers = [north, south];
  const sent = [group_1, group_2, group_3];
  const aVisit = need.calls + (cdn ? 0 : need.files);
  const busy = servers.map((count, region) => {
    const load = need.groups.reduce((sum, g, i) => sum + (sent[i] === region ? g.visits * aVisit : 0), 0);
    return count > 0 ? new Frac(load, count * need.server_rps) : new Frac(load > 0 ? 1 : 0);
  });
  const times = need.groups.map((g, i) => {
    const region = sent[i];
    if (!busy[region].below(1)) return null;
    const trip = region ? g.south : g.north;
    let trips = need.file_trips * (cdn ? g.edge : trip) + need.call_trips * trip;
    if (region !== home) trips += need.home_trips * need.between_ms;
    return new Frac(need.work_ms).over(new Frac(1).minus(busy[region])).plus(trips);
  });
  const opened = servers.filter((count, region) => count > 0 || home === region).length;
  const cost = (north + south) * need.server_price + opened * need.region_price + cdn * need.cdn_price;
  return { busy, times, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { home: [0, 1], cdn: [0, 1], north: [0, 100], south: [0, 100], group_1: [0, 1], group_2: [0, 1], group_3: [0, 1] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  return [
    ...m.times.map((ms, i) => [`group_${i + 1}`, ms !== null && ms.atMost(need.groups[i].limit_ms)]),
    ["busy", m.busy.every((b) => b.atMost(new Frac(70, 100)))],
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
