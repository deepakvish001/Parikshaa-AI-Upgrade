const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Count the ordered ways to write N as a product of exactly k numbers, each at least 2, modulo 1000000007.
function coursePlans(N, k) {
  const mod = 1000000007n;
  const choose = [[1n]];
  for (let a = 1; a < 90; a++) {
    const row = choose[a - 1];
    const next = [1n];
    for (let b = 1; b < a; b++) next.push((row[b - 1] + row[b]) % mod);
    next.push(1n);
    choose.push(next);
  }
  const powers = [];
  let rest = N;
  for (let p = 2; p * p <= rest; p++) {
    if (rest % p !== 0) continue;
    let e = 0;
    while (rest % p === 0) {
      rest /= p;
      e++;
    }
    powers.push(e);
  }
  if (rest > 1) powers.push(1);
  let total = 0n;
  for (let j = 1; j <= k; j++) {
    let withIdle = 1n;
    for (const e of powers) withIdle = (withIdle * choose[e + j - 1][e]) % mod;
    const term = (choose[k][j] * withIdle) % mod;
    total = (total + ((k - j) % 2 === 0 ? term : mod - term)) % mod;
  }
  return total;
}

for (let i = 0; i < data[0]; i++) console.log(String(coursePlans(data[1 + 2 * i], data[2 + 2 * i])));
