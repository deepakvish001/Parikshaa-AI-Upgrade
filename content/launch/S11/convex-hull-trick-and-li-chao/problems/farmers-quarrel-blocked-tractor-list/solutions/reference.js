const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestAllowed(n, q, fee, rate, h, banned) {
  const hulls = Array.from({ length: 2 * n }, () => []);
  const order = [...Array(n).keys()].sort((a, b) => rate[b] - rate[a] || fee[a] - fee[b]);
  for (const i of order) {
    const m = rate[i], b = fee[i];
    for (let node = i + n; node > 0; node >>= 1) {
      const hull = hulls[node];
      if (hull.length && hull[hull.length - 1][0] === m) continue;
      while (hull.length > 1) {
        const [m1, b1] = hull[hull.length - 2];
        const [m2, b2] = hull[hull.length - 1];
        if ((b - b1) * (m1 - m2) > (b2 - b1) * (m1 - m)) break;
        hull.pop();
      }
      hull.push([m, b]);
    }
  }
  const pointer = new Int32Array(2 * n);
  const farmers = [...Array(q).keys()].sort((a, b) => h[a] - h[b]);
  const best = new Array(q).fill(-1);
  for (const j of farmers) {
    const t = h[j];
    let value = -1;
    const visit = (node) => {
      const hull = hulls[node];
      let k = pointer[node];
      let cost = hull[k][0] * t + hull[k][1];
      while (k + 1 < hull.length) {
        const later = hull[k + 1][0] * t + hull[k + 1][1];
        if (later > cost) break;
        cost = later;
        k++;
      }
      pointer[node] = k;
      if (value < 0 || cost < value) value = cost;
    };
    let left = 0;
    for (const stop of [...banned[j].slice().sort((a, b) => a - b), n + 1]) {
      for (let lo = left + n, hi = stop - 1 + n; lo < hi; lo >>= 1, hi >>= 1) {
        if (lo & 1) visit(lo++);
        if (hi & 1) visit(--hi);
      }
      left = stop;
    }
    best[j] = value;
  }
  return best;
}

const n = data[0], q = data[1];
const fee = [], rate = [], h = [], banned = [];
for (let i = 0; i < n; i++) {
  fee.push(data[2 + 2 * i]);
  rate.push(data[3 + 2 * i]);
}
let at = 2 + 2 * n;
for (let j = 0; j < q; j++) {
  h.push(data[at]);
  const c = data[at + 1];
  banned.push(data.slice(at + 2, at + 2 + c));
  at += 2 + c;
}
console.log(cheapestAllowed(n, q, fee, rate, h, banned).join(" "));
