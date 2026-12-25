const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPairs(n, w, d, amount) {
  const seen = new Int32Array(d);
  let total = 0;
  for (let j = 0; j < n; j++) {
    if (j > w) seen[amount[j - w - 1] % d]--;
    const r = amount[j] % d;
    total += seen[(d - r) % d];
    seen[r]++;
  }
  return total;
}

const [n, w, d] = data;
console.log(String(countPairs(n, w, d, data.slice(3))));
