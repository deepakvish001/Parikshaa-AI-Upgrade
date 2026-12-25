const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function common(x, y) {
  while (y !== 0) [x, y] = [y, x % y];
  return x;
}

function below(list, place) {
  let lo = 0;
  let hi = list.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (list[mid] < place) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

// queries holds [l, r], 1-based. Return one count per query.
function baseCount(c, queries) {
  const table = [c];
  for (let half = 1; 2 * half <= c.length; half *= 2) {
    const prev = table[table.length - 1];
    const row = [];
    for (let i = 0; i + half < prev.length; i++) row.push(common(prev[i], prev[i + half]));
    table.push(row);
  }
  const where = new Map();
  c.forEach((x, i) => {
    if (!where.has(x)) where.set(x, []);
    where.get(x).push(i + 1);
  });
  return queries.map(([l, r]) => {
    const k = 31 - Math.clz32(r - l + 1);
    const g = common(table[k][l - 1], table[k][r - (1 << k)]);
    const spots = where.get(g) || [];
    return below(spots, r + 1) - below(spots, l);
  });
}

const [n, q] = data;
const c = data.slice(2, 2 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(baseCount(c, queries).join("\n"));
