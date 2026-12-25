const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds [l, r], 1-based. Return one number per query.
function mostPoles(a, queries) {
  const table = [Int32Array.from(a)];
  for (let half = 1; 2 * half <= a.length; half *= 2) {
    const prev = table[table.length - 1];
    const row = new Int32Array(prev.length - half);
    for (let i = 0; i < row.length; i++) row[i] = Math.max(prev[i], prev[i + half]);
    table.push(row);
  }
  return queries.map(([l, r]) => {
    let low = 0;
    let high = r - l + 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      const end = r - mid + 1;
      const k = 31 - Math.clz32(end - l + 1);
      if (Math.max(table[k][l - 1], table[k][end - (1 << k)]) >= mid) low = mid;
      else high = mid - 1;
    }
    return low;
  });
}

const [n, q] = data;
const a = data.slice(2, 2 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(mostPoles(a, queries).join("\n"));
