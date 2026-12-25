const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds [l, r], 1-based. Return one answer per query.
function shortestRun(a, x, queries) {
  const n = a.length;
  const last = new Array(30).fill(n);
  const end = new Int32Array(n);
  const table = [new Int32Array(n)];
  for (let i = n - 1; i >= 0; i--) {
    let latest = 0;
    for (let b = 0; b < 30; b++) {
      if (!((x >> b) & 1)) continue;
      if ((a[i] >> b) & 1) last[b] = i;
      latest = Math.max(latest, last[b]);
    }
    end[i] = latest;
    table[0][i] = latest < n ? latest - i + 1 : n + 1;
  }
  for (let half = 1; 2 * half <= n; half *= 2) {
    const prev = table[table.length - 1];
    const row = new Int32Array(prev.length - half);
    for (let i = 0; i < row.length; i++) row[i] = Math.min(prev[i], prev[i + half]);
    table.push(row);
  }
  return queries.map(([l, r]) => {
    const start = l - 1;
    let low = 0;
    let high = n;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (end[mid] <= r - 1) low = mid + 1;
      else high = mid;
    }
    if (low <= start) return -1;
    const k = 31 - Math.clz32(low - start);
    return Math.min(table[k][start], table[k][low - (1 << k)]);
  });
}

const [n, q, x] = data;
const a = data.slice(3, 3 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(shortestRun(a, x, queries).join("\n"));
