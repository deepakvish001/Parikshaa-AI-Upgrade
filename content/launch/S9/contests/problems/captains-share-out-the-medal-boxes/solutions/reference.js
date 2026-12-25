const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the number of medals of box i + 1. Return [box, medals left] or [0, 0].
function winningMove(n, a) {
  const M = 1000000;
  const low = new Int32Array(M + 1);
  for (let q = 2; q <= M; q++)
    if (!low[q]) for (let m = q; m <= M; m += q) if (!low[m]) low[m] = q;
  let s = 0;
  for (let x of a) {
    while (x > 1) {
      const q = low[x];
      let e = 0;
      while (x % q === 0) { x /= q; e++; }
      s ^= e;
    }
  }
  if (s === 0) return [0, 0];
  for (let i = 0; i < n; i++) {
    const x = a[i];
    let rest = x, best = x;
    while (rest > 1) {
      const q = low[rest];
      let e = 0;
      while (rest % q === 0) { rest /= q; e++; }
      if ((e ^ s) < e) best = Math.min(best, x / q ** (e - (e ^ s)));
    }
    if (best < x) return [i + 1, best];
  }
  return [0, 0];
}

const n = data[0];
console.log(winningMove(n, data.slice(1, n + 1)).join(" "));
