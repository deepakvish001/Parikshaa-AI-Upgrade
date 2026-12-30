/** The design to rent as { servers, cache_gb, file_servers }, or null when no design holds every need. */
function plan(need) {
  const servers = 1 + Math.ceil(((need.searches + need.opens) * 100) / (75 * need.server_rps));
  const forDisk = Math.ceil((2 * need.books * need.book_mb) / (need.disk_gb * 1000));
  let best = null;
  let price = need.budget + 1;
  for (const [cache_gb, percent] of need.hits) {
    const megabits = need.opens * (100 - percent) * need.book_mb * 8; // times 100
    const file_servers = Math.max(forDisk, 1 + Math.ceil(megabits / (70 * need.link_mbps)));
    if (servers > 100 || file_servers > 200) continue;
    const design = { servers, cache_gb, file_servers };
    const { cost } = simulate(need, design);
    if (cost < price) [price, best] = [cost, design];
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The peak, with one app server and one file server down. The numbers are exact fractions; a busy of null means that nobody is left. */
function simulate(need, { servers, cache_gb, file_servers }) {
  const hit = Math.max(...need.hits.filter(([gb]) => gb <= cache_gb).map(([, percent]) => percent));
  const mbps = new Frac(need.opens * (100 - hit) * need.book_mb * 8, 100);
  return {
    serverBusy: servers > 1 ? new Frac(need.searches + need.opens, (servers - 1) * need.server_rps) : null,
    diskBusy: new Frac(2 * need.books * need.book_mb, file_servers * need.disk_gb * 1000),
    linkBusy: file_servers > 1 ? mbps.over((file_servers - 1) * need.link_mbps) : null,
    cost: servers * (need.server_price + cache_gb * need.gb_price) + file_servers * need.file_price,
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { servers: [1, 100], cache_gb: [0, 256], file_servers: [1, 200] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 3 || !Object.entries(limits).every(inside)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["servers", m.serverBusy !== null && m.serverBusy.atMost(new Frac(75, 100))],
    ["disk", m.diskBusy.atMost(1)],
    ["network", m.linkBusy !== null && m.linkBusy.atMost(new Frac(70, 100))],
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
