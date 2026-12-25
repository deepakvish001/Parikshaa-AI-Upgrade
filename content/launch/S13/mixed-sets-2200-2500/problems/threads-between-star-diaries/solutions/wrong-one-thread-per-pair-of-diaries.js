const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const MOD = 1000000007;

// a * b % MOD without passing 2^53
function mul(a, b) {
  return ((((a * (b >>> 16)) % MOD) * 65536) % MOD + a * (b & 65535)) % MOD;
}

function power(a, e) {
  let r = 1;
  for (; e; e >>>= 1, a = mul(a, a)) if (e & 1) r = mul(r, a);
  return r;
}

// x[i][j]: pages of diary i that show star j.
function bindings(n, K, x) {
  const pages = new Array(K).fill(0);
  for (const row of x) for (let j = 0; j < K; j++) pages[j] += row[j];
  const small = Array.from({ length: K }, (_, a) => Array.from({ length: K }, (_, b) => (a === b ? 1 : 0)));
  let result = 1;
  for (let i = 0; i + 1 < n; i++) {
    const row = x[i];
    let lines = 0; // all pairs of equal stars between diary i and any diary, itself too
    for (let j = 0; j < K; j++) lines += row[j] * pages[j];
    if (lines === 0) return 0;
    result = mul(result, lines);
    const inverse = power(lines, MOD - 2);
    for (let a = 0; a < K; a++) {
      const part = (row[a] * inverse) % MOD;
      for (let b = 0; b < K; b++) small[a][b] = (small[a][b] + (MOD - part) * row[b]) % MOD;
    }
  }
  for (let a = 0; a < K; a++) {
    let pivot = a;
    while (pivot < K && small[pivot][a] === 0) pivot++;
    if (pivot === K) return 0;
    if (pivot !== a) {
      [small[a], small[pivot]] = [small[pivot], small[a]];
      result = (MOD - result) % MOD;
    }
    result = mul(result, small[a][a]);
    const inverse = power(small[a][a], MOD - 2);
    for (let r = a + 1; r < K; r++) {
      const times = mul(small[r][a], inverse);
      for (let b = a; b < K; b++) small[r][b] = (small[r][b] + mul(MOD - times, small[a][b])) % MOD;
    }
  }
  return result;
}

const n = data[0], K = data[1], x = [];
for (let i = 0; i < n; i++) x.push(data.slice(2 + i * K, 2 + i * K + K).map((v) => Math.min(v, 1)));
console.log(bindings(n, K, x));
