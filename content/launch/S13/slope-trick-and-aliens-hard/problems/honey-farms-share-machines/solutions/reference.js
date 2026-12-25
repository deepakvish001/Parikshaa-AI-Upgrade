const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Lists are 1-based. Return the largest total of exactly k pairs.
function bestPairs(n, k, gain, parent, toll) {
  // e, o: an even or odd number of children look for a partner here;
  // e2, o2: the same, and one grandchild will be the partner of this farm.
  const e = new Float64Array(n + 1), o = new Float64Array(n + 1);
  const e2 = new Float64Array(n + 1), o2 = new Float64Array(n + 1);
  // The best doubled value with a fee per pair, plus the fee of exactly k pairs.
  // This is never below the true answer and meets it at the right fee.
  const bound = (fee) => {
    e.fill(0);
    o.fill(-Infinity);
    e2.fill(-Infinity);
    o2.fill(-Infinity);
    for (let v = n; v > 1; v--) {
      const own = 2 * gain[v] - fee, road = 2 * toll[v];
      const done = Math.max(e[v], o[v] + own, e2[v] + own);
      const seek = e[v] + own - road;
      const child = Math.max(o[v], o2[v] + own) - road;
      const p = parent[v], a = e[p], b = o[p], c = e2[p], d = o2[p];
      e[p] = Math.max(a + done, b + seek);
      o[p] = Math.max(b + done, a + seek);
      e2[p] = Math.max(c + done, d + seek, a + child);
      o2[p] = Math.max(d + done, c + seek, b + child);
    }
    return Math.max(e[1], Math.max(o[1], e2[1]) + 2 * gain[1] - fee) + 2 * fee * k;
  };
  let lo = 0, hi = 0;
  for (let v = 1; v <= n; v++) {
    lo -= 2 * toll[v];
    hi = Math.max(hi, 2 * gain[v] + 1);
  }
  while (lo < hi) {
    const fee = Math.floor((lo + hi) / 2);
    if (bound(fee) <= bound(fee + 1)) hi = fee;
    else lo = fee + 1;
  }
  return bound(lo) / 2;
}

const [n, k] = data;
const gain = [0, ...data.slice(2, n + 2)], parent = [0, 0], toll = [0, 0];
for (let i = n + 2; i < data.length; i += 2) {
  parent.push(data[i]);
  toll.push(data[i + 1]);
}
console.log(String(bestPairs(n, k, gain, parent, toll) + 0));
