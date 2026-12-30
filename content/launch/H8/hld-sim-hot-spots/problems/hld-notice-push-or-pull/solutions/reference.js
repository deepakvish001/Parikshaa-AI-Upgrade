/** The design to rent as { line, workers, nodes }, or null when no design holds every need. */
function plan(need) {
  let pushes = new Frac(0);
  for (const [line, , posts] of [[0, 0, 0], ...need.groups]) {
    pushes = pushes.plus(new Frac(line * posts, 3600));
    for (let nodes = 1; nodes <= 100 && nodes * need.node_price <= need.budget; nodes++) {
      const { busy } = simulate(need, { line, workers: 0, nodes });
      if (!busy.below(1)) continue;
      // What all workers must do in a second: the steady pushes, and the largest account in time.
      const wanted = pushes.plus(new Frac(line, need.reach_s));
      const speed = new Frac(1).minus(busy).times(1000).over(need.write_ms);
      if (!wanted.atMost(speed.times(500))) continue;
      const design = { line, workers: wanted.over(speed).up(), nodes };
      if (report(need, design).every(([, ok]) => ok)) return design;
    }
  }
  return null;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The store, one opening of the app and the slowest push at the peak, in exact fractions. */
function simulate(need, { line, workers, nodes }) {
  let pushes = new Frac(0);
  let pulled = new Frac(0);
  let largest = 0;
  for (const [followers, accounts, posts] of need.groups) {
    if (followers <= line) {
      pushes = pushes.plus(new Frac(followers * posts, 3600));
      largest = followers; // the sizes rise
    } else {
      pulled = pulled.plus(new Frac(followers * accounts, need.users));
    }
  }
  const lookups = pulled.plus(1);
  const busy = lookups.times(need.opens).plus(pushes).over(nodes * need.node_ops);
  let openMs = null; // null: the store cannot keep up, or the workers cannot
  let reachS = null;
  if (busy.below(1)) {
    const free = new Frac(1).minus(busy);
    openMs = lookups.times(need.read_ms).over(free);
    const rate = free.times(workers * 1000).over(need.write_ms);
    if (largest === 0) reachS = new Frac(0);
    else if (pushes.below(rate)) reachS = new Frac(largest).over(rate.minus(pushes));
  }
  const cost = workers * need.worker_price + nodes * need.node_price;
  return { busy, openMs, reachS, cost };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  if (Object.keys(design).length !== 3) return [["design", false]];
  const inside = (name, low, high) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  if (!inside("line", 0, 10 ** 7) || !inside("workers", 0, 500) || !inside("nodes", 1, 100)) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["store", m.busy.atMost(new Frac(70, 100))],
    ["open_time", m.openMs !== null && m.openMs.atMost(need.open_ms)],
    ["reach", m.reachS !== null && m.reachS.atMost(need.reach_s)],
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
