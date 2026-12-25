const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pairs i < j whose lamps blink together by second L.
function countPairs(n, L, a) {
  let top = 1;
  for (const x of a) if (x > top) top = x;
  const cnt = new Float64Array(top + 1);
  const mu = new Int32Array(top + 1);
  for (const x of a) cnt[x]++;
  mu[1] = 1;
  for (let i = 1; i <= top; i++) {
    if (mu[i] !== 0) for (let j = 2 * i; j <= top; j += i) mu[j] -= mu[i];
  }
  const parts = Array.from({ length: top + 1 }, () => []); // every squarefree d that divides D
  for (let d = 1; d <= top; d++) {
    if (mu[d] !== 0) for (let m = d; m <= top; m += d) parts[m].push(d);
  }
  let ordered = 0; // pairs (i, j) in both orders, and i = j too
  const pre = new Float64Array(top + 1);
  for (let D = 1; D <= top; D++) {
    const K = Math.floor(top / D);
    for (let u = 1; u <= K; u++) pre[u] = pre[u - 1] + cnt[D * u];
    if (pre[K] === 0) continue;
    for (const d of parts[D]) {
      const T = Math.floor((L * (D / d)) / (D * D));
      let found = 0;
      if (T >= K * K) {
        found = pre[K] * pre[K];
      } else {
        for (let u = 1; u <= K; u++) {
          if (cnt[D * u] > 0) found += cnt[D * u] * pre[Math.min(K, Math.floor(T / u))];
        }
      }
      ordered += mu[d] * found;
    }
  }
  let alone = 0;
  for (const x of a) if (x <= L) alone++;
  return (ordered - alone) / 2;
}

const n = data[0], L = data[1];
console.log(String(countPairs(n, L, data.slice(2, 2 + n))));
