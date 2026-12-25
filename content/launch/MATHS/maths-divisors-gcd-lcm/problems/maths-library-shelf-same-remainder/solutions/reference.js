function common(x, y) {
  while (y) { const t = x % y; x = y; y = t; }
  return x;
}

function sameRemainder(a, queries) {
  // queries is a list of [l, r], positions start at 1.
  const m = a.length - 1;
  const first = new Int32Array(m);
  for (let i = 0; i < m; i++) first[i] = Math.abs(a[i + 1] - a[i]);
  const table = [first];
  for (let half = 1; 2 * half <= m; half *= 2) {
    const prev = table[table.length - 1];
    const next = new Int32Array(prev.length - half);
    for (let i = 0; i < next.length; i++) next[i] = common(prev[i], prev[i + half]);
    table.push(next);
  }
  return queries.map(([l, r]) => {
    const length = r - l;
    if (length === 0) return 0;
    const k = 31 - Math.clz32(length);
    return common(table[k][l - 1], table[k][r - 1 - (1 << k)]);
  });
}

const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [n, q] = data;
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(sameRemainder(data.slice(2, 2 + n), queries).join("\n"));
