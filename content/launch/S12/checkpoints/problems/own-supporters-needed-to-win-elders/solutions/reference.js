const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds [l, r, t] with l and r counted from 1.
function fewestOwn(v, queries) {
  const n = v.length;
  const groups = [];
  for (let bits = 0; bits < 30; bits++) {
    const before = new Int32Array(n + 1);
    const values = [];
    for (let i = 0; i < n; i++) {
      const inside = v[i] >> bits === 1;
      before[i + 1] = before[i] + (inside ? 1 : 0);
      if (inside) values.push(v[i]);
    }
    if (!values.length) continue;
    const total = new Float64Array(values.length + 1);
    values.forEach((x, k) => (total[k + 1] = total[k] + x));
    const table = [Int32Array.from(values)];
    for (let half = 1; 2 * half <= values.length; half *= 2) {
      const last = table[table.length - 1];
      const row = new Int32Array(last.length - half);
      for (let i = 0; i < row.length; i++) row[i] = Math.min(last[i], last[i + half]);
      table.push(row);
    }
    groups.push({ before, total, table });
  }
  return queries.map(([l, r, t]) => {
    let own = 0, have = 0;
    for (const { before, total, table } of groups) {
      if (have >= t) break;
      const lo = before[l - 1], hi = before[r];
      if (lo === hi) continue;
      const level = 31 - Math.clz32(hi - lo);
      const small = Math.min(table[level][lo], table[level][hi - (1 << level)]);
      if (have < small) {
        const need = Math.min(small, t);
        own += need - have;
        have = need;
      }
      if (have >= t) break;
      have += total[hi] - total[lo];
    }
    if (have < t) own += t - have;
    return own;
  });
}

const n = data[0], q = data[1];
const v = data.slice(2, 2 + n);
const queries = [];
for (let k = 0; k < q; k++) queries.push(data.slice(2 + n + 3 * k, 5 + n + 3 * k));
console.log(fewestOwn(v, queries).join("\n"));
