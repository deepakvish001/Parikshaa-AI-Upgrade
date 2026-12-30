/** The new design as { chunk_s, edge_gb, servers, shards, file_servers }, or null when no design holds every need. */
function redesign(need) {
  const listeners = 5 * need.listeners;
  let best = null;
  let price = 2 * need.bill + 1;
  for (let chunk_s = 2; chunk_s <= 30; chunk_s++) {
    const servers = Math.ceil((listeners * 100) / (chunk_s * 70 * need.server_rps));
    const shards = Math.ceil((listeners * 100) / (chunk_s * 70 * need.save_rps));
    for (const [edge_gb, percent] of need.hits) {
      const wait = percent * need.near_ms + (100 - percent) * need.far_ms;
      if (1000 * chunk_s * need.kbps * 100 > (100 * need.start_ms - wait) * need.line_kbps) continue;
      const kilobits = listeners * need.kbps * (2 * need.sitting_s + chunk_s) * (100 - percent);
      const file_servers = Math.ceil(kilobits / (2 * need.sitting_s * 1000 * 80 * need.file_mbps));
      if (servers > 500 || shards > 200 || file_servers > 500) continue;
      const design = { chunk_s, edge_gb, servers, shards, file_servers };
      const { cost } = simulate(need, design);
      if (cost < price) [price, best] = [cost, design];
    }
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The library after the growth. The numbers are exact fractions. */
function simulate(need, { chunk_s, edge_gb, servers, shards, file_servers }) {
  const listeners = 5 * need.listeners;
  const hit = Math.max(...need.hits.filter(([gb]) => gb <= edge_gb).map(([, percent]) => percent));
  const requests = new Frac(listeners, chunk_s);
  const mbps = new Frac(listeners * need.kbps, 1000).times(new Frac(chunk_s, 2 * need.sitting_s).plus(1));
  const wait = new Frac(hit * need.near_ms + (100 - hit) * need.far_ms, 100);
  return {
    serverBusy: requests.over(servers * need.server_rps),
    shardBusy: requests.over(shards * need.save_rps),
    fileBusy: mbps.times(new Frac(100 - hit, 100)).over(file_servers * need.file_mbps),
    startMs: wait.plus(new Frac(1000 * chunk_s * need.kbps, need.line_kbps)),
    cost: need.fixed + edge_gb * need.gb_price + servers * need.server_price + shards * need.shard_price + file_servers * need.file_price,
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { chunk_s: [2, 30], edge_gb: [0, 1000], servers: [1, 500], shards: [1, 200], file_servers: [1, 500] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (Object.keys(design).length !== 5 || !Object.entries(limits).every(inside)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["servers", m.serverBusy.atMost(new Frac(70, 100))],
    ["shards", m.shardBusy.atMost(new Frac(70, 100))],
    ["files", m.fileBusy.atMost(new Frac(80, 100))],
    ["start", m.startMs.atMost(need.start_ms)],
    ["cost", m.cost <= 2 * need.bill],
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
  const design = redesign(need);
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
