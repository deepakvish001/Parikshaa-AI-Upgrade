/** The design to rent as { machines, disks, batch, zip }, or null when no design holds every need. */
function plan(need) {
  for (const [zip, [left]] of need.zips.entries()) {
    for (let machines = 1; machines <= 100; machines++) {
      const disks = Math.max(1, Math.ceil((need.total_gb * left) / (100 * machines * need.disk_gb)));
      if (disks > 12 || machines * (need.machine_price + disks * need.disk_price) > need.budget) continue;
      const most = Math.min(200, Math.floor(need.lose / machines) + 1);
      for (let batch = 1; batch <= most; batch++) {
        const design = { machines, disks, batch, zip };
        if (report(need, design).every(([, ok]) => ok)) return design;
      }
    }
  }
  return null;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** What one machine does with its scans, what a power cut takes, the room and the cost. Exact numbers. */
function simulate(need, { machines, disks, batch, zip }) {
  const [left, us] = need.zips[zip];
  const work = batch * (need.scan_us + us) + need.batch_us; // microseconds for one batch
  const load = need.scans * work;
  const room = machines * batch * 1e6;
  let freshUs = null; // the machine cannot keep up
  if (load < room) {
    const fill = new Frac((batch - 1) * machines * 1e6, need.scans);
    freshUs = new Frac(work).times(room).over(room - load).plus(fill);
  }
  return {
    freshUs,
    lost: machines * (batch - 1),
    hasGb: machines * disks * need.disk_gb,
    needsGb: new Frac(need.total_gb * left, 100),
    cost: machines * (need.machine_price + disks * need.disk_price),
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { machines: [1, 100], disks: [1, 12], batch: [1, 200], zip: [0, need.zips.length - 1] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["fresh", m.freshUs !== null && m.freshUs.atMost(need.limit_ms * 1000)],
    ["power_cut", m.lost <= need.lose],
    ["room", m.needsGb.atMost(m.hasGb)],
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
