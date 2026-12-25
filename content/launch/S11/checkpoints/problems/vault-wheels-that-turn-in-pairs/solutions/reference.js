const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestPresses(n, m, d) {
  const want = d.map((x) => (m - x) % m);
  const base = new Array(n).fill(0);
  for (let i = 1; i < n; i++) base[i] = (want[i] - base[i - 1] + m) % m;
  if (n % 2) {
    const k = (want[0] - base[n - 1] + m) % m;
    const total = (t) => base.reduce((sum, b, i) => sum + ((b + (i % 2 ? m - t : t)) % m), 0);
    if (m % 2) return total(k % 2 ? (k + m) / 2 : k / 2);
    if (k % 2) return -1;
    return Math.min(total(k / 2), total(k / 2 + m / 2));
  }
  if (base[n - 1] !== want[0]) return -1;
  const up = base.filter((_, i) => i % 2 === 0).sort((a, b) => a - b);
  const down = base.filter((_, i) => i % 2 === 1).sort((a, b) => a - b);
  const start = base.reduce((a, b) => a + b, 0);
  const half = n / 2;
  let best = start;
  let below = 0;
  for (let j = half - 1; j >= 0 && up[j] !== 0; j--) {
    const t = m - up[j];
    while (below < half && down[below] < t) below++;
    if (j === 0 || up[j - 1] !== up[j]) best = Math.min(best, start - m * (half - j) + m * below);
  }
  return best;
}

console.log(fewestPresses(data[0], data[1], data.slice(2)));
