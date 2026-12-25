const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestBlend(n, k, s, w) {
  const mid = (n - 1) >> 1;
  const cols = [];
  let total = 0;
  let need = s;
  for (let j = 0; j < k; j++) {
    const col = Float64Array.from(w, (row) => row[j]).sort();
    for (const v of col) total += Math.abs(v - col[mid]);
    need -= col[mid];
    cols.push(col);
  }
  const step = need > 0 ? 1 : -1;
  need = Math.abs(need);
  let rank = mid;
  while (need > 0) {
    let room = 0;
    for (const col of cols) room += Math.abs(col[rank + step] - col[rank]);
    const price = step > 0 ? 2 * rank + 2 - n : n - 2 * rank;
    const used = Math.min(room, need);
    total += used * price;
    need -= used;
    rank += step;
  }
  return total;
}

const [n, k, s] = data;
const w = [];
for (let i = 0; i < n; i++) w.push(data.slice(3 + i * k, 3 + (i + 1) * k));
console.log(String(bestBlend(n, k, s, w)));
