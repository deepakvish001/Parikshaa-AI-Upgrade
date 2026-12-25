const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of paired blocks with at least k tickets.
function pairSumRows(a, k) {
  const m = a.length - 1;
  const size = 2 * m + 1;
  const t = new Float64Array(size).fill(-5e9);
  for (let i = 0; i < m; i++) t[2 * i + 1] = a[i + 1] - a[i];
  const d = new Int32Array(size);
  const need = k - 1;
  let center = 0, right = 0, total = 0;
  for (let c = 0; c < size; c++) {
    let r = c < right ? Math.min(right - c, d[2 * center - c]) : 0;
    while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] === t[c + r + 1]) r++;
    d[c] = r;
    if (c + r > right) { center = c; right = c + r; }
    if (r >= need) total += Math.floor((r - need) / 2) + 1;
  }
  return total;
}

console.log(String(pairSumRows(data.slice(2), data[1])));
