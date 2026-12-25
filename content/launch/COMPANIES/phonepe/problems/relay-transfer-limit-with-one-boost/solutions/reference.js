const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [amount, links], or null when no route of at most k links exists.
function largestTransfer(n, k, b, from, to, limit) {
  const out = Array.from({ length: n + 1 }, () => []);
  for (let i = 0; i < from.length; i++) out[from[i]].push([to[i], limit[i]]);
  const fewest = (x) => {
    const dist = new Int32Array(2 * n + 2).fill(-1);
    const queue = [2];
    dist[2] = 0;
    for (let head = 0; head < queue.length; head++) {
      const state = queue[head], u = state >> 1, used = state & 1;
      if (u === n) return dist[state];
      if (dist[state] >= k) continue;
      for (const [v, c] of out[u]) {
        let next;
        if (c >= x) next = 2 * v + used;
        else if (!used && c + b >= x) next = 2 * v + 1;
        else continue;
        if (dist[next] < 0) {
          dist[next] = dist[state] + 1;
          queue.push(next);
        }
      }
    }
    return -1;
  };
  let links = fewest(1);
  if (links < 0) return null;
  let low = 1, high = 2000000000;
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    const found = fewest(mid);
    if (found < 0) high = mid - 1;
    else {
      low = mid;
      links = found;
    }
  }
  return [low, links];
}

const [n, m, k, b] = data;
const from = [], to = [], limit = [];
for (let i = 0; i < m; i++) {
  from.push(data[4 + 3 * i]);
  to.push(data[5 + 3 * i]);
  limit.push(data[6 + 3 * i]);
}
const answer = largestTransfer(n, k, b, from, to, limit);
console.log(answer === null ? "-1" : answer.join(" "));
