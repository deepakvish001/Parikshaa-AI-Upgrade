const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// roads is a list of [a, b, company]. Return the number of loop drives with the discount.
function tollLoops(n, k, roads) {
  const around = Array.from({ length: n + 1 }, () => []);
  for (const [a, b, c] of roads) {
    around[a].push([b, c]);
    around[b].push([a, c]);
  }
  const order = Array.from({ length: n }, (_, i) => i + 1);
  order.sort((p, q) => around[p].length - around[q].length || p - q);
  const place = new Int32Array(n + 1);
  order.forEach((j, i) => { place[j] = i; });
  const near = order.map((j) => Int32Array.from(around[j], ([b, c]) => place[b] * k + c - 1).sort());
  const byEnd = new Int32Array(n);
  const byStart = new Int32Array(n * k);
  const byLast = new Int32Array(n * k);
  const exact = new Int32Array(n * k * k);
  let total = 0;
  for (let u = 0; u < n; u++) {
    for (let pass = 0; pass < 2; pass++) {
      for (const road of near[u]) {
        const v = Math.floor(road / k);
        const x = road % k;
        if (v >= u) break;
        const row = near[v];
        for (let j = 0; j < row.length; j++) {
          const last = row[j];
          const w = (last / k) | 0;
          if (w >= u) break;
          if (last - w * k === x) continue;
          const start = w * k + x;
          const both = last * k + x;
          if (pass === 0) {
            total += byEnd[w]++;
            total -= byStart[start]++;
            total -= byLast[last]++;
            total += exact[both]++;
          } else {
            byEnd[w] = byStart[start] = byLast[last] = exact[both] = 0;
          }
        }
      }
    }
  }
  return total;
}

const [n, m, k] = data;
const roads = [];
for (let i = 0; i < m; i++) roads.push(data.slice(3 + 3 * i, 6 + 3 * i));
console.log(tollLoops(n, k, roads));
