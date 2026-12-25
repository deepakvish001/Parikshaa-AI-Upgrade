const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the answer as a BigInt: it can pass 2^53.
function bestSheet(x, h) {
  const n = x.length;
  const L = [0], R = [n - 1];
  for (let i = 1; i < n; i++) if (h[i] > h[L[L.length - 1]]) L.push(i);
  for (let j = n - 2; j >= 0; j--) if (h[j] > h[R[R.length - 1]]) R.push(j);
  R.reverse();
  const bx = x.map((v) => BigInt(v)), bh = h.map((v) => BigInt(v));
  let best = 0n;
  const solve = (a, b, c, d) => {
    if (a > b) return;
    const mid = (a + b) >> 1, i = L[mid];
    let pick = c, top = null;
    for (let k = c; k <= d; k++) {
      const j = R[k];
      const value = (bh[i] + bh[j]) * (bx[j] - bx[i]);
      if (top === null || value > top) { top = value; pick = k; }
    }
    if (top > best) best = top;
    solve(a, mid - 1, c, pick);
    solve(mid + 1, b, pick, d);
  };
  solve(0, L.length - 1, 0, R.length - 1);
  return best;
}

const n = Number(data[0]);
const x = data.slice(1, n + 1).map(Number);
const h = data.slice(n + 1, 2 * n + 1).map(Number);
console.log(String(bestSheet(x, h)));
