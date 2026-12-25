const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestFee(n, flights) {
  const pays = (fee) => {
    const low = new Array(n + 1).fill(0);
    for (let round = 0; round < n; round++) {
      let changed = false;
      for (const [u, v, w] of flights) {
        if (low[u] + w + fee < low[v]) {
          low[v] = low[u] + w + fee;
          changed = true;
        }
      }
      if (!changed) return false;
    }
    return true;
  };
  let left = 0;
  let right = 0;
  for (const f of flights) right = Math.max(right, -f[2]);
  while (left < right) {
    const mid = Math.floor((left + right) / 2);
    if (pays(mid)) left = mid + 1;
    else right = mid;
  }
  return left;
}

const n = data[0], m = data[1];
const flights = [];
for (let i = 0; i < m; i++) flights.push(data.slice(2 + 3 * i, 5 + 3 * i));
console.log(smallestFee(n, flights));
