const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the expected points modulo 1000000007.
function expectedBoard(k, score) {
  const mod = 1000000007n;
  const n = score.length;
  const inv = [0n, 1n];
  for (let i = 2; i <= n; i++) inv.push(((mod - mod / BigInt(i)) * inv[Number(mod % BigInt(i))]) % mod);
  const rank = score.slice().sort((a, b) => b - a);
  let total = 0n;
  let m = n;
  for (let i = n - 1; i >= 0; i--) {
    if (i === n - 1 || rank[i] !== rank[i + 1]) m = i + 1;
    total = (total + BigInt(rank[i]) * BigInt(Math.min(k, m)) * inv[m]) % mod;
  }
  return Number(total);
}

const [n, k] = data;
console.log(expectedBoard(k, data.slice(2, 2 + n)));
