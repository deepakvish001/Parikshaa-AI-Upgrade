const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 998244353;

function mul(a, b) {
  return (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
}

// a holds the n grades. Return the number of plans modulo 998244353.
function sealPlans(n, K, a) {
  const ways = new Array(n + 1).fill(0);
  const prefix = new Array(n + 2).fill(0);
  const top = new Array(n + 1).fill(0);
  const lo = new Int32Array(n + 1);
  const hi = new Int32Array(n + 1);
  ways[0] = 1;
  prefix[1] = 1;
  let front = 0;
  let back = 0;
  let total = 0;
  for (let i = 1; i <= n; i++) {
    const grade = a[i - 1];
    let start = i - 1;
    while (back > front && top[back - 1] <= grade) {
      back--;
      start = lo[back];
      const sum = (prefix[hi[back] + 1] - prefix[lo[back]] + MOD) % MOD;
      total = (total - mul(top[back] % MOD, sum) + MOD) % MOD;
    }
    top[back] = grade;
    lo[back] = start;
    hi[back] = i - 1;
    total = (total + mul(grade % MOD, (prefix[i] - prefix[start] + MOD) % MOD)) % MOD;
    back++;
    const gone = i - K - 1;
    if (gone >= 0) {
      total = (total - mul(top[front] % MOD, ways[gone]) + MOD) % MOD;
      lo[front]++;
      if (lo[front] > hi[front]) front++;
    }
    ways[i] = total;
    prefix[i + 1] = (prefix[i] + total) % MOD;
  }
  return ways[n];
}

console.log(sealPlans(data[0], data[1], data.slice(2)));
