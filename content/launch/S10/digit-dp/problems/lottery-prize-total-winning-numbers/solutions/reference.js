const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// lo and hi are BigInt, m is a number. Return the total modulo 1000000007 as a BigInt.
function prizeTotal(lo, hi, m) {
  const MOD = 1000000007n;
  const cnt = [new Array(m).fill(0n)];
  const val = [new Array(m).fill(0n)];
  cnt[0][0] = 1n;
  let place = 1n;
  for (let r = 1; r < 20; r++) {
    const c = new Array(m).fill(0n);
    const v = new Array(m).fill(0n);
    for (let t = 0; t < m; t++)
      for (let d = 0; d < 10; d++) {
        const u = (((t - d) % m) + m) % m;
        c[t] = (c[t] + cnt[r - 1][u]) % MOD;
        v[t] = (v[t] + BigInt(d) * place * cnt[r - 1][u] + val[r - 1][u]) % MOD;
      }
    cnt.push(c);
    val.push(v);
    place = (place * 10n) % MOD;
  }
  const upto = (n) => {
    const digits = n.toString();
    let total = 0n;
    let front = 0n;
    let used = 0;
    for (let i = 0; i < digits.length; i++) {
      const r = digits.length - 1 - i;
      const x = Number(digits[i]);
      for (let d = 0; d < x; d++) {
        const t = (((-used - d) % m) + m) % m;
        total = (total + (front * 10n + BigInt(d)) * 10n ** BigInt(r) * cnt[r][t] + val[r][t]) % MOD;
      }
      front = front * 10n + BigInt(x);
      used += x;
    }
    if (used % m === 0) total = (total + n) % MOD;
    return total;
  };
  return (upto(hi) - upto(lo - 1n) + MOD) % MOD;
}

console.log(String(prizeTotal(BigInt(data[0]), BigInt(data[1]), Number(data[2]))));
