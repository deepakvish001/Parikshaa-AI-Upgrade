/** The design to rent as { servers, cache_gb, shards }, or null when no design holds every need. */
function plan(need) {
  const links = need.day.reduce((sum, [hours, , writes]) => sum + hours * 3600 * writes, 0);
  const disk = Math.ceil((links * need.keep_days * need.link_bytes) / (75 * need.shard_gb * 1e7));
  let best = null;
  let price = Infinity;
  for (const [gb, hit] of need.hits) {
    // of the worst part, both in hundredths, so that they stay whole
    const requests = Math.max(...need.day.map(([, reads, writes]) => reads * (100 - hit) + 100 * writes));
    const units = Math.max(...need.day.map(([, reads, writes]) => reads * hit + (reads * (100 - hit) + 100 * writes) * need.miss_units));
    const servers = Math.max(1, Math.ceil(units / (70 * need.server_units)));
    const shards = Math.max(1, disk, Math.ceil(requests / (80 * need.shard_rps)));
    if (servers > 200 || shards > 64) continue;
    const cost = servers * need.server_price + gb * need.gb_price + shards * need.shard_price;
    if (cost < price) [price, best] = [cost, { servers, cache_gb: gb, shards }];
  }
  return price > need.budget ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** How busy each part is at its worst over the day, as exact fractions. */
function simulate(need, { servers, cache_gb, shards }) {
  const hit = Math.max(...need.hits.filter(([gb]) => gb <= cache_gb).map(([, percent]) => percent));
  const max = (a, b) => (a.below(b) ? b : a);
  let serverBusy = new Frac(0);
  let shardBusy = new Frac(0);
  let links = 0; // new links in one day
  for (const [hours, reads, writes] of need.day) {
    const hits = new Frac(reads * hit, 100);
    const requests = new Frac(reads + writes).minus(hits);
    const units = requests.times(need.miss_units).plus(hits);
    serverBusy = max(serverBusy, units.over(servers * need.server_units));
    shardBusy = max(shardBusy, requests.over(shards * need.shard_rps));
    links += hours * 3600 * writes;
  }
  const diskFull = new Frac(links * need.keep_days * need.link_bytes, shards * need.shard_gb * 1e9);
  const cost = servers * need.server_price + cache_gb * need.gb_price + shards * need.shard_price;
  return { serverBusy, shardBusy, diskFull, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { servers: [1, 200], cache_gb: [0, 256], shards: [1, 64] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["servers", m.serverBusy.atMost(new Frac(70, 100))],
    ["shards", m.shardBusy.atMost(new Frac(80, 100))],
    ["disk", m.diskFull.atMost(new Frac(75, 100))],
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
