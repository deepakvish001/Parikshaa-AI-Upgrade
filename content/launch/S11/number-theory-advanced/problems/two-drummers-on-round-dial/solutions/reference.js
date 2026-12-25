const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// sum of floor((a * i + b) / m) over 0 <= i < n, all BigInt
function floorSum(n, m, a, b) {
  let total = 0n;
  while (n) {
    total += (((n - 1n) * n) / 2n) * (a / m);
    a %= m;
    total += n * (b / m);
    b %= m;
    const last = a * n + b;
    if (last < m) break;
    n = last / m;
    b = last % m;
    [m, a] = [a, m];
  }
  return total;
}

// Return how many i in 1..n have (a * i) % m < (b * i) % m.
function countBehind(n, m, a, b) {
  const N = BigInt(n);
  const M = BigInt(m);
  const gap = BigInt((a - b + m) % m);
  let behind = floorSum(N + 1n, M, BigInt(a), 0n) - floorSum(N + 1n, M, BigInt(b), 0n) - floorSum(N + 1n, M, gap, 0n);
  if (a < b) behind += (N * (N + 1n)) / 2n;
  return Number(behind);
}

const out = [];
for (let at = 1; at < 1 + 4 * data[0]; at += 4) out.push(countBehind(data[at], data[at + 1], data[at + 2], data[at + 3]));
console.log(out.join("\n"));
