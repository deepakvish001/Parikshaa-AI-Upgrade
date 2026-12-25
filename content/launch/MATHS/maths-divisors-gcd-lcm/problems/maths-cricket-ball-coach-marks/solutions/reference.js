function markTotal(n, m) {
  // n and m are BigInt values
  const mod = 1000000007n;
  let total = 0n;
  for (let d = m; d <= n;) {
    const q = n / d;
    const last = n / q;
    const block = ((d + last) * (last - d + 1n)) / 2n;
    total = (total + block * q) % mod;
    d = last + 1n;
  }
  return total;
}

const [n, m] = require("fs").readFileSync(0, "utf8").trim().split(/\s+/).map(BigInt);
console.log(String(markTotal(n, m)));
