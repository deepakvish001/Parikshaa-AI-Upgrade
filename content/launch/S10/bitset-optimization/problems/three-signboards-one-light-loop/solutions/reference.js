const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cheapestLoop(cost, pairs) {
  const n = cost.length;
  const words = (n + 31) >> 5;
  const order = cost.map((_, i) => i).sort((i, j) => cost[i] - cost[j]);
  const place = new Int32Array(n);
  order.forEach((i, p) => (place[i] = p));
  const near = new Uint32Array(n * words);
  for (const [u, v] of pairs) {
    const x = place[u - 1];
    const y = place[v - 1];
    near[x * words + (y >>> 5)] |= 1 << (y & 31);
    near[y * words + (x >>> 5)] |= 1 << (x & 31);
  }
  let best = -1;
  for (const [u, v] of pairs) {
    const x = place[u - 1];
    const y = place[v - 1];
    for (let w = 0; w < words; w++) {
      const both = near[x * words + w] & near[y * words + w];
      if (both !== 0) {
        const z = w * 32 + 31 - Math.clz32(both & -both);
        const total = cost[order[x]] + cost[order[y]] + cost[order[z]];
        if (best < 0 || total < best) best = total;
        break;
      }
    }
  }
  return best;
}

const n = data[0];
const pairs = [];
for (let i = 0; i < data[1]; i++) pairs.push([data[2 + n + 2 * i], data[3 + n + 2 * i]]);
console.log(cheapestLoop(data.slice(2, 2 + n), pairs));
