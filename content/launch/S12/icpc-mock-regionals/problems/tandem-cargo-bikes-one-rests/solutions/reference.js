const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [smallest gap, smallest stamina of a rider who can rest].
function restRider(n, a) {
  const b = Int32Array.from(a).sort();
  const m = n >> 1, top = 1000000000;
  const preHi = new Int32Array(m + 1), preLo = new Int32Array(m + 1).fill(top);
  const qHi = new Int32Array(m + 1), qLo = new Int32Array(m + 1).fill(top);
  const rHi = new Int32Array(m + 1), rLo = new Int32Array(m + 1).fill(top);
  for (let i = 0; i < m; i++) {
    const s = b[i] + b[2 * m - i];
    preHi[i + 1] = Math.max(preHi[i], s);
    preLo[i + 1] = Math.min(preLo[i], s);
  }
  for (let i = m - 1; i >= 0; i--) {
    const s = b[i + 1] + b[2 * m - i];
    qHi[i] = Math.max(qHi[i + 1], s);
    qLo[i] = Math.min(qLo[i + 1], s);
    const t = b[i] + b[2 * m - 1 - i];
    rHi[i] = Math.max(rHi[i + 1], t);
    rLo[i] = Math.min(rLo[i + 1], t);
  }
  let best = top, who = 0;
  for (let r = 0; r < n; r++) {
    let gap;
    if (r <= m) {
      gap = Math.max(preHi[r], qHi[r]) - Math.min(preLo[r], qLo[r]);
    } else {
      const k = 2 * m - r;
      gap = Math.max(preHi[k], rHi[k]) - Math.min(preLo[k], rLo[k]);
    }
    if (gap < best) {
      best = gap;
      who = b[r];
    }
  }
  return [best, who];
}

console.log(restRider(data[0], data.slice(1)).join(" "));
