const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function planReading(limit, read, solve) {
  const n = read.length;
  const rank = new Int32Array(n);
  solve.map((_, i) => i).sort((a, b) => solve[a] - solve[b] || a - b).forEach((i, place) => (rank[i] = place));
  let size = 1;
  while (size < n) size *= 2;
  const cnt = new Float64Array(2 * size), total = new Float64Array(2 * size), pen = new Float64Array(2 * size);
  let best = [0, 0, 0], clock = 0;
  for (let k = 1; k <= n; k++) {
    clock += read[k - 1];
    let v = size + rank[k - 1];
    cnt[v] = 1;
    total[v] = pen[v] = solve[k - 1];
    for (v >>= 1; v; v >>= 1) {
      const a = 2 * v, b = a + 1;
      cnt[v] = cnt[a] + cnt[b];
      total[v] = total[a] + total[b];
      pen[v] = pen[a] + pen[b] + total[a] * cnt[b];
    }
    const left = limit - clock;
    if (left < 0) break;
    let count = 0, used = 0, cost = 0;
    v = 1;
    while (v < size) {
      v *= 2;
      if (used + total[v] <= left) {
        cost += pen[v] + used * cnt[v];
        count += cnt[v];
        used += total[v];
        v++;
      }
    }
    if (used + total[v] <= left) {
      cost += pen[v] + used * cnt[v];
      count += cnt[v];
    }
    cost += count * clock;
    if (count && (count > best[0] || (count === best[0] && cost < best[1]))) best = [count, cost, k];
  }
  return best;
}

const [n, limit] = data;
const read = [], solve = [];
for (let i = 0; i < n; i++) {
  read.push(data[2 + 2 * i]);
  solve.push(data[3 + 2 * i]);
}
console.log(planReading(limit, read, solve).join(" "));
