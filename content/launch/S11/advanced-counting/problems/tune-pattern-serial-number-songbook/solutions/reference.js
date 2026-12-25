const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// tune holds the n tunes. Return the serial number of its pattern modulo 1000000007.
function patternRank(n, tune) {
  const mod = 1000000007;
  const names = new Map();
  const code = [], before = [];
  for (const t of tune) {
    before.push(names.size);
    if (!names.has(t)) names.set(t, names.size + 1);
    code.push(names.get(t));
  }
  const ways = new Array(n + 1).fill(1);
  let rank = 1;
  for (let i = n - 1; i >= 0; i--) {
    rank = (rank + (code[i] - 1) * ways[before[i]]) % mod;
    for (let m = 0; m < i; m++) ways[m] = (m * ways[m] + ways[m + 1]) % mod;
  }
  return rank;
}

console.log(String(patternRank(data[0], data.slice(1))));
