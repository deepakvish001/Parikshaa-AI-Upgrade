const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestPrize(a, k) {
  const n = a.length;
  a.sort((x, y) => x - y);
  const suffix = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) suffix[i] = suffix[i + 1] + a[i];
  let value = suffix[0] / n;
  let left = k - 1;
  let c = 0;
  while (left > 0) {
    while (c < n && a[c] <= value) c++;
    if (c === n) break;
    const target = suffix[c] / (n - c);
    let steps = left;
    if (target > a[c] && c > 0) {
      const need = Math.ceil(Math.log((target - a[c]) / (target - value)) / Math.log1p(-(n - c) / n));
      steps = Math.min(left, Math.max(1, need));
    }
    value = target - (target - value) * Math.pow(c / n, steps);
    left -= steps;
  }
  return value;
}

console.log(bestPrize(data.slice(2), data[1]).toFixed(10));
