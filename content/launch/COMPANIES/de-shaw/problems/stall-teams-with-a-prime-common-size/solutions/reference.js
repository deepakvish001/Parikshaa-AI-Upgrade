const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const MOD = 1000000007n;

function times(x, y) {
  return Number((BigInt(x) * BigInt(y)) % MOD);
}

function primeTeams(k, a) {
  const M = 1000000007;
  const n = a.length;
  let top = 0;
  for (const x of a) top = Math.max(top, x);
  const seen = new Int32Array(top + 1);
  for (const x of a) seen[x]++;
  const inverse = new Array(n + 1).fill(1);
  for (let i = 2; i <= n; i++) inverse[i] = times(M - Math.floor(M / i), inverse[M % i]);
  const choose = new Array(n + 1).fill(0);
  choose[k] = 1;
  for (let m = k + 1; m <= n; m++) choose[m] = times(times(choose[m - 1], m), inverse[m - k]);
  const composite = new Uint8Array(top + 1);
  for (let p = 2; p <= top; p++)
    if (!composite[p])
      for (let m = 2 * p; m <= top; m += p) composite[m] = 1;
  const exact = new Array(top + 1).fill(0);
  let total = 0;
  for (let d = top; d > 1; d--) {
    let have = 0, bigger = 0;
    for (let m = d; m <= top; m += d) {
      have += seen[m];
      bigger += exact[m];
    }
    if (have < k) continue;
    exact[d] = (((choose[have] - bigger) % M) + M) % M;
    if (!composite[d]) total = (total + exact[d]) % M;
  }
  return total;
}

const [n, k] = data;
console.log(String(primeTeams(k, data.slice(2, 2 + n))));
