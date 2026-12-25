const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of pairs from different lanes whose sum is a multiple of k.
function countPairs(n, k, qty, lane) {
  const every = new Map();
  const own = new Map();
  let pairs = 0;
  for (let i = 0; i < n; i++) {
    const r = qty[i] % k;
    const want = (k - r) % k;
    pairs += (every.get(want) || 0) - (own.get(lane[i] + "," + want) || 0);
    every.set(r, (every.get(r) || 0) + 1);
    const key = lane[i] + "," + r;
    own.set(key, (own.get(key) || 0) + 1);
  }
  return pairs;
}

const n = data[0];
const k = data[1];
const qty = [];
const lane = [];
for (let i = 0; i < n; i++) {
  qty.push(data[2 + 2 * i]);
  lane.push(data[3 + 2 * i]);
}
console.log(String(countPairs(n, k, qty, lane)));
