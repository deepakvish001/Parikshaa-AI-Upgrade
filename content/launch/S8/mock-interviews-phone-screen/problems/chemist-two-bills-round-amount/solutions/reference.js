const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// bill is in the order made. Count close pairs (gap at most d) with a sum divisible by m.
function countPairs(n, m, d, bill) {
  const seen = new Int32Array(m);
  let pairs = 0;
  for (let j = 0; j < n; j++) {
    if (j > d) seen[bill[j - d - 1] % m]--;
    const r = bill[j] % m;
    pairs += seen[(m - r) % m];
    seen[r]++;
  }
  return pairs;
}

console.log(String(countPairs(data[0], data[1], data[2], data.slice(3))));
