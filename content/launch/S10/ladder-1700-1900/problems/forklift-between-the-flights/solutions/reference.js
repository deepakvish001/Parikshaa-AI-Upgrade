const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function earliestFinish(t, blocks) {
  const n = t.length;
  const gaps = blocks.length + 1;
  const starts = [0, ...blocks.map((b) => b[1])];
  const ends = [...blocks.map((b) => b[0]), Infinity];
  const jump = t.map((need) => {
    const row = new Int32Array(gaps + 1).fill(gaps - 1);
    for (let g = gaps - 1; g >= 0; g--) row[g] = ends[g] - starts[g] >= need ? g : row[g + 1];
    return row;
  });
  const best = new Float64Array(1 << n).fill(Infinity);
  best[0] = 0;
  for (let mask = 0; mask + 1 < 1 << n; mask++) {
    const now = best[mask];
    let low = 0;
    let high = gaps - 1;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (ends[mid] > now) high = mid;
      else low = mid + 1;
    }
    const start = Math.max(now, starts[low]);
    const end = ends[low];
    for (let i = 0; i < n; i++) {
      if ((mask >> i) & 1) continue;
      let done = start + t[i];
      if (done > end) done = starts[jump[i][low + 1]] + t[i];
      if (done < best[mask | (1 << i)]) best[mask | (1 << i)] = done;
    }
  }
  return best[(1 << n) - 1];
}

const n = data[0];
const m = data[1];
const t = data.slice(2, 2 + n);
const blocks = [];
for (let j = 0; j < m; j++) blocks.push([data[2 + n + 2 * j], data[3 + n + 2 * j]]);
console.log(String(earliestFinish(t, blocks)));
