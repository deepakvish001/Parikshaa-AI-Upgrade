const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// corridor i joins a[i] and b[i] with length w[i]. Return the number of partner pairs.
function mutualPairs(n, a, b, w) {
  const length = new Array(n + 1).fill(Infinity), best = new Array(n + 1).fill(0);
  const offer = (room, other, d) => {
    if (d < length[room] || (d === length[room] && other < best[room])) {
      length[room] = d;
      best[room] = other;
    }
  };
  for (let i = 0; i < a.length; i++) {
    offer(a[i], b[i], w[i]);
    offer(b[i], a[i], w[i]);
  }
  let pairs = 0;
  for (let u = 1; u <= n; u++) if (best[u] > u && best[best[u]] === u) pairs++;
  return pairs;
}

const n = data[0], m = data[1];
const a = [], b = [], w = [];
for (let i = 0; i < m; i++) {
  a.push(data[2 + 3 * i]);
  b.push(data[3 + 3 * i]);
  w.push(data[4 + 3 * i]);
}
console.log(mutualPairs(n, a, b, w));
