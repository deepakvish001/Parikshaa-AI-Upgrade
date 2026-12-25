const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestPicks(a, queries) {
  const up = Int32Array.from(a).sort();
  const n = up.length;
  const pre = [0];
  for (let i = 0; i < n; i++) pre.push(pre[i] + up[n - 1 - i]);
  return queries.map(([t, r]) => {
    let lo = 0, hi = n;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (up[n - 1 - mid] >= r) lo = mid + 1;
      else hi = mid;
    }
    if (lo < t) return -1;
    return pre[t - 1] + (lo - t + 1) * (r - 1) + pre[n] - pre[lo] + 1;
  });
}

const n = data[0], q = data[1];
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(fewestPicks(data.slice(2, 2 + n), queries).join("\n"));
