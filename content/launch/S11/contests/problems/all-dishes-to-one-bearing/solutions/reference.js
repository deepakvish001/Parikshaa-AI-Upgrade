const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Forward costs p a notch, backward q. Return the smallest total as a BigInt.
function leastEnergy(n, M, p, q, a) {
  a.sort((x, y) => x - y);
  const b = a.concat(a.map((v) => v + M));
  const pre = new Array(2 * n + 1).fill(0);
  for (let i = 0; i < 2 * n; i++) pre[i + 1] = pre[i] + b[i];
  const reach = Math.floor((q * M) / (p + q));
  let best = null;
  let lo = 0, mid = 0, hi = 0;
  for (let k = 0; k < n; k++) {
    const x = a[k] + M;
    while (hi < 2 * n && b[hi] <= x) hi++;
    while (b[lo] <= x - M) lo++;
    while (b[mid] < x - reach) mid++;
    const back = BigInt(q) * (BigInt(M - x) * BigInt(mid - lo) + BigInt(pre[mid] - pre[lo]));
    const forth = BigInt(p) * (BigInt(x) * BigInt(hi - mid) - BigInt(pre[hi] - pre[mid]));
    const total = back + forth;
    if (best === null || total < best) best = total;
  }
  return best;
}

const [n, M, p, q] = data;
console.log(String(leastEnergy(n, M, p, q, data.slice(4))));
