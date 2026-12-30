/** The second region as { standby, sync, ship_min, snap_h }, or null when no design holds every need. */
function plan(need) {
  let best = null;
  let lowest = null;
  for (const sync of [0, 1]) {
    for (let standby = 0; standby <= 12; standby++) {
      let [ship, snap] = [60, 48]; // as rarely as the disasters allow
      for (const d of need.disasters) {
        if (d.kind === "garbled") snap = Math.min(snap, Math.floor((d.loss_min - d.minutes) / 60));
        if (d.kind !== "region") continue;
        const rest = d.back_min - d.minutes - Math.max(0, need.servers - standby) * need.start_min;
        if (!sync) ship = Math.min(ship, d.loss_min - need.send_min);
        if (standby === 0) snap = Math.min(snap, Math.floor(((rest - need.load_min) * need.replay) / 60));
        else if (!sync) ship = Math.min(ship, rest * need.replay);
      }
      if (ship < 1 || snap < 1) continue;
      const design = { standby, sync, ship_min: ship, snap_h: snap };
      const held = Object.fromEntries(report(need, design));
      if (!held.loss || !held.back || !held.entry) continue;
      const { cost } = simulate(need, design);
      if (lowest === null || cost.below(lowest)) [lowest, best] = [cost, design];
    }
  }
  return best === null || !lowest.atMost(need.budget) ? null : best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** What each disaster of the list does to the passbook with this design, in minutes. */
function simulate(need, { standby, sync, ship_min, snap_h }) {
  const gap = 60 * snap_h;
  const loss = [];
  const back = [];
  for (const { kind, minutes } of need.disasters) {
    if (kind === "region") {
      const missing = Math.max(0, need.servers - standby);
      let down = new Frac(minutes + missing * need.start_min);
      if (standby === 0) down = down.plus(need.load_min).plus(new Frac(gap, need.replay));
      else if (!sync) down = down.plus(new Frac(ship_min, need.replay));
      loss.push(sync ? 0 : ship_min + need.send_min);
      back.push(down);
    } else if (kind === "garbled") {
      loss.push(gap + minutes);
      back.push(new Frac(minutes + need.load_min));
    } else {
      // the link between the regions is cut
      loss.push(0);
      back.push(new Frac(sync ? minutes : 0));
    }
  }
  const entryMs = need.own_ms + (sync ? need.trip_ms : 0);
  const log = sync ? need.sync_price : new Frac(1440 * need.ship_price, ship_min);
  const cost = new Frac(24 * need.snap_price, snap_h).plus(standby * need.server_price).plus(log);
  return { loss, back, entryMs, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 4) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("standby", 0, 12) || !inside("sync", 0, 1) || !inside("ship_min", 1, 60) || !inside("snap_h", 1, 48)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["loss", need.disasters.every((d, i) => m.loss[i] <= d.loss_min)],
    ["back", need.disasters.every((d, i) => m.back[i].atMost(d.back_min))],
    ["entry", m.entryMs <= need.limit_ms],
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
