const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(x, y) {
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

// queries holds [l, r], 1-based. Return one answer per query.
function largestSteps(a, queries) {
  const table = [a.slice(1).map((x, i) => Math.abs(x - a[i]))];
  for (let half = 1; 2 * half <= a.length - 1; half *= 2) {
    const prev = table[table.length - 1];
    const row = [];
    for (let i = 0; i + half < prev.length; i++) row.push(common(prev[i], prev[i + half]));
    table.push(row);
  }
  return queries.map(([l, r]) => {
    if (l === r) return 0;
    const k = 31 - Math.clz32(r - l);
    return common(table[k][l - 1], table[k][r - 1 - (1 << k)]);
  });
}

const [n, q] = data;
const a = data.slice(2, 2 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(largestSteps(a, queries).join("\n"));
