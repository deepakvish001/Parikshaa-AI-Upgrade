const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] describe the cable above dish i (i = 2..n). Return [total, dish].
function bestDrop(n, parent, length, listed) {
  const count = new Array(n + 1).fill(0);
  const owner = new Array(n + 1).fill(0);
  const saved = new Array(n + 1).fill(0);
  for (const d of listed) {
    count[d] += 1;
    owner[d] += d;
  }
  let total = 0;
  for (let v = n; v > 1; v--) {
    if (count[v] === 0) continue;
    total += length[v];
    if (count[v] === 1) saved[owner[v]] += length[v];
    count[parent[v]] += count[v];
    owner[parent[v]] += owner[v];
  }
  let dish = listed[0];
  for (const d of listed)
    if (saved[d] > saved[dish] || (saved[d] === saved[dish] && d < dish)) dish = d;
  return [total - saved[dish], dish];
}

const n = data[0];
const k = data[1];
const parent = [0, 0, ...data.slice(2, n + 1)];
const length = [0, 0, ...data.slice(n + 1, 2 * n)];
console.log(bestDrop(n, parent, length, data.slice(2 * n, 2 * n + k)).join(" "));
