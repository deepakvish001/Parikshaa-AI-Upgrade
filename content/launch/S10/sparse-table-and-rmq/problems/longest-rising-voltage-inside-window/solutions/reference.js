const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds [l, r], 1-based. Return one length per query.
function longestClimb(v, queries) {
  const n = v.length;
  const table = [new Int32Array(n).fill(1)];
  for (let i = 1; i < n; i++) if (v[i] > v[i - 1]) table[0][i] = table[0][i - 1] + 1;
  const last = new Int32Array(n).fill(n - 1);
  for (let i = n - 2; i >= 0; i--) last[i] = v[i + 1] > v[i] ? last[i + 1] : i;
  for (let half = 1; 2 * half <= n; half *= 2) {
    const prev = table[table.length - 1];
    const row = new Int32Array(prev.length - half);
    for (let i = 0; i < row.length; i++) row[i] = Math.max(prev[i], prev[i + half]);
    table.push(row);
  }
  return queries.map(([l, r]) => {
    const a = l - 1;
    const b = r - 1;
    const end = Math.min(last[a], b);
    let ans = end - a + 1;
    if (end < b) {
      const k = 31 - Math.clz32(b - end);
      ans = Math.max(ans, table[k][end + 1], table[k][b - (1 << k) + 1]);
    }
    return ans;
  });
}

const [n, q] = data;
const v = data.slice(2, 2 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(longestClimb(v, queries).join("\n"));
