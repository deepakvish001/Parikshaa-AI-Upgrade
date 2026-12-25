const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pairs that can share a bill.
function countPairs(t, f, m, w) {
  const rides = t.map((minute, i) => [minute, f[i]]).sort((a, b) => a[0] - b[0]);
  const seen = new Int32Array(m);
  let left = 0, total = 0;
  for (const [minute, fare] of rides) {
    while (rides[left][0] < minute - w) {
      seen[rides[left][1] % m]--;
      left++;
    }
    total += seen[(m - (fare % m)) % m];
    seen[fare % m]++;
  }
  return total;
}

const [n, m, w] = data;
console.log(String(countPairs(data.slice(3, 3 + n), data.slice(3 + n), m, w)));
