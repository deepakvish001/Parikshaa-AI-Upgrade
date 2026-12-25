const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] and joy[i] are for enclosure i; index 0 is not used.
function bestTour(k, parent, length, joy) {
  const n = joy.length - 1;
  const none = -Infinity;
  const best = joy.map((v) => [none, v]);
  for (let child = n; child >= 2; child--) {
    const up = parent[child];
    const a = best[up], b = best[child];
    const size = Math.min(k, a.length + b.length - 2);
    const cur = new Array(size + 1).fill(none);
    for (let i = 0; i < a.length && i <= size; i++) cur[i] = a[i];
    for (let i = 1; i < a.length && i < size; i++)
      for (let j = 1; j < b.length && i + j <= size; j++)
        cur[i + j] = Math.max(cur[i + j], a[i] + b[j] - 2 * length[child]);
    best[up] = cur;
    best[child] = null;
  }
  return best[1][k];
}

const n = data[0], k = data[1];
const joy = [0, ...data.slice(2, n + 2)];
const parent = [0, 0], length = [0, 0];
for (let i = n + 2; i + 1 < data.length; i += 2) {
  parent.push(data[i]);
  length.push(data[i + 1]);
}
console.log(String(bestTour(k, parent, length, joy)));
