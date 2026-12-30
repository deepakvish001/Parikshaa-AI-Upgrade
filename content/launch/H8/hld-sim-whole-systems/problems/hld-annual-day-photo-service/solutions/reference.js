/** The design to rent as { resizers, sizes, hot_days, cdn_days }, or null when no design holds every need. */
function plan(need) {
  const keepsUp = (resizers, sizes) => {
    const speed = resizers * need.copies_hour;
    let waiting = 0;
    return need.uploads.every((photos) => {
      waiting = Math.max(0, waiting + photos * sizes - speed);
      return waiting <= need.wait_hours * speed;
    });
  };
  const days = need.views.length;
  let best = null;
  let price = new Frac(need.budget + 1);
  for (let sizes = 1; sizes <= 4; sizes++) {
    if (!keepsUp(300, sizes)) continue;
    let [low, high] = [1, 300];
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      if (keepsUp(mid, sizes)) high = mid;
      else low = mid + 1;
    }
    for (let cdn = 0; cdn <= days; cdn++) {
      for (let hot = 0; hot <= days; hot++) {
        const design = { resizers: low, sizes, hot_days: hot, cdn_days: cdn };
        if (!report(need, design).every(([, ok]) => ok)) continue;
        const { cost } = simulate(need, design);
        if (cost.below(price)) [price, best] = [cost, design];
      }
    }
  }
  return best;
}

// ---- The simulator. The judge runs your design in the same one. ----
/** The queue hour by hour, then the views day by day. Whole KB inside, exact GB and paise outside. */
function simulate(need, { resizers, sizes, hot_days, cdn_days }) {
  const days = need.views.length;
  const [hot, cdn] = [Math.min(hot_days, days), Math.min(cdn_days, days)];
  const [storeKb, viewKb] = need.table[sizes - 1];
  const speed = resizers * need.copies_hour;
  let [waiting, mostWaiting, allPhotos] = [0, 0, 0];
  for (const photos of need.uploads) {
    waiting = Math.max(0, waiting + photos * sizes - speed);
    mostWaiting = Math.max(mostWaiting, waiting);
    allPhotos += photos;
  }
  let [byCdn, byHot, byCold, mostOrigin] = [0, 0, 0, 0]; // views
  for (const [d, thousands] of need.views.entries()) {
    const edge = d < cdn ? thousands * 10 * need.cdn_percent : 0;
    const rest = thousands * 1000 - edge;
    byCdn += edge;
    if (d < hot) byHot += rest;
    else byCold += rest;
    mostOrigin = Math.max(mostOrigin, rest);
  }
  // a price in KB can pass 2^53, so the GB come first, as fractions
  const gb = (kb) => new Frac(kb, 1e6);
  const store = gb(allPhotos * storeKb).times(hot * need.hot_price + (days - hot) * need.cold_price);
  const traffic = gb(byCdn * viewKb).times(need.cdn_price).plus(gb(byCold * viewKb).times(need.fetch_price));
  return {
    mostWaiting,
    originGb: gb(mostOrigin * viewKb),
    fastViews: byCdn + byHot,
    views: byCdn + byHot + byCold,
    cost: store.plus(traffic).plus(resizers * need.resizer_price),
  };
}

/** Each need with true when this design holds it. */
function report(need, design) {
  const limits = { resizers: [1, 300], sizes: [1, 4], hot_days: [0, 14], cdn_days: [0, 14] };
  const inside = ([name, [low, high]]) => Number.isInteger(design[name]) && low <= design[name] && design[name] <= high;
  const isDesign = Object.keys(design).length === Object.keys(limits).length && Object.entries(limits).every(inside);
  if (!isDesign) return [["design", false]];
  const m = simulate(need, design);
  return [
    ["queue", m.mostWaiting <= need.wait_hours * design.resizers * need.copies_hour],
    ["origin", m.originGb.atMost(need.origin_gb)],
    ["fast", m.fastViews * 100 >= need.fast_percent * m.views],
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
  console.log(JSON.stringify(design));
  console.log(design === null ? "no design" : report(need, design).map(([name, ok]) => `${name}:${ok ? "ok" : "fail"}`).join(" "));
}
