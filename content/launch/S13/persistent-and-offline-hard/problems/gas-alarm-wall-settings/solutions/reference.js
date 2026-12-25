const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i][j] and w[i][j] are the setting and the cost of an alarm. Return the least total cost.
function leastCost(r, c, a, w) {
  const values = Float64Array.from(new Set(a.flat())).sort();
  let cost = 0;
  // a job: the final settings of these cells lie in values[lo..hi]; a part is [level, first, end]
  const all = [];
  for (let i = 0; i < r; i++) all.push([i, 0, c]);
  const jobs = [[0, values.length - 1, all]];
  const low = new Int32Array(r * c + r);
  const pick = new Int32Array(r * c + r);
  const from = new Int32Array(r);
  while (jobs.length > 0) {
    const [lo, hi, cells] = jobs.pop();
    if (lo === hi) {
      const x = values[lo];
      for (const [i, first, end] of cells) {
        for (let j = first; j < end; j++) cost += w[i][j] * Math.abs(a[i][j] - x);
      }
      continue;
    }
    const mid = (lo + hi) >> 1;
    const edge = values[mid];
    const many = cells.length;
    let used = 0;
    // low[from[k] + x]: the best of part k and the parts below it when part k cuts at first + x or before
    for (let k = many - 1; k >= 0; k--) {
      const [i, first, end] = cells[k];
      const row = a[i];
      const one = w[i];
      from[k] = used;
      let total = 0;
      let best = Infinity;
      let at = first;
      for (let j = first; j <= end; j++) {
        let t = total;
        if (k + 1 < many) t += low[from[k + 1] + Math.min(j, cells[k + 1][2]) - cells[k + 1][1]];
        if (t < best) {
          best = t;
          at = j;
        }
        low[used] = best;
        pick[used++] = at;
        if (j < end) total += row[j] > edge ? one[j] : -one[j];
      }
    }
    const small = [];
    const large = [];
    let cut = c;
    for (let k = 0; k < many; k++) {
      const [i, first, end] = cells[k];
      cut = pick[from[k] + Math.min(cut, end) - first];
      if (cut > first) small.push([i, first, cut]);
      if (cut < end) large.push([i, cut, end]);
    }
    if (large.length > 0) jobs.push([mid + 1, hi, large]);
    if (small.length > 0) jobs.push([lo, mid, small]);
  }
  return cost;
}

const [r, c] = data;
const rows = [];
for (let k = 2; k < 2 + 2 * r * c; k += c) rows.push(data.slice(k, k + c));
console.log(leastCost(r, c, rows.slice(0, r), rows.slice(r)));
