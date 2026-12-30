/** The new design as { busy_servers, quiet_servers, hot_days, backup_every }, or null when no design holds every need. */
function trim(need) {
  const { now } = need;
  const old = simulate(need, now).bill;
  const room = 70 * need.server_rps;
  const tries = {
    busy_servers: [1 + Math.ceil((need.busy_rate * 100) / room)],
    quiet_servers: [1 + Math.ceil((need.quiet_rate * 100) / room)],
    hot_days: need.ages.map(([days]) => days),
    backup_every: [need.lose_hours],
  };
  const savings = Object.entries(tries).map(([name, values]) => {
    let best = { saved: 0, name, value: now[name] };
    for (const value of values) {
      const design = { ...now, [name]: value };
      const held = Object.fromEntries(report(need, design));
      if (!held.door || !held.photos || !held.backups) continue;
      const saved = old - simulate(need, design).bill;
      if (saved > best.saved) best = { saved, name, value };
    }
    return best;
  });
  savings.sort((a, b) => b.saved - a.saved);
  const design = { ...now };
  for (const { name, value } of savings.slice(0, need.max_changes)) design[name] = value;
  return report(need, design).every(([, ok]) => ok) ? design : null;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** Whether the servers left after a loss carry the load, the slow opens and the month's bill. All whole numbers. */
function simulate(need, { busy_servers: busy, quiet_servers: quiet, hot_days, backup_every }) {
  const room = 70 * need.server_rps; // what one server may carry, times 100
  const carried = need.busy_rate * 100 <= (busy - 1) * room && need.quiet_rate * 100 <= (quiet - 1) * room;
  const hot = Math.min(hot_days, need.kept_days);
  const slow = 100 - Math.max(...need.ages.filter(([days]) => days <= hot).map(([, percent]) => percent));
  const hours = busy * need.busy_hours + quiet * (24 - need.busy_hours);
  const backups = Math.ceil((24 * need.backup_days) / backup_every);
  let bill = hours * 30 * need.server_hour;
  bill += need.gb_a_day * (hot * need.hot_gb + (need.kept_days - hot) * need.cold_gb);
  bill += Math.floor((need.opens * slow) / 100) * need.fetch + backups * need.backup_price;
  return { door: busy > 1 && quiet > 1 && carried, slow, bill };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { busy_servers: [1, 500], quiet_servers: [1, 500], hot_days: [0, 365], backup_every: [1, 24] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  const { now } = need;
  return [
    ["door", m.door],
    ["photos", m.slow <= need.slow_percent],
    ["backups", design.backup_every <= need.lose_hours],
    ["changes", Object.keys(now).filter((name) => design[name] !== now[name]).length <= need.max_changes],
    ["cost", m.bill <= Math.floor((2 * simulate(need, now).bill) / 3)],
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
  const design = trim(need);
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
