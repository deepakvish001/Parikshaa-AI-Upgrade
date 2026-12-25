const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// p is the roster, t the log. Return [count, smallest start, counted from 1].
function hiddenRoster(m, n, p, t) {
  const mod = 2147483647;
  const times = (a, b) => (((a * (b >>> 16)) % mod) * 65536 + a * (b & 65535)) % mod;
  const power = [0, 1].map(() => {
    const z = 2 + Math.floor(Math.random() * (mod - 3));
    const row = new Int32Array(1000001);
    row[0] = 1;
    for (let i = 1; i <= 1000000; i++) row[i] = times(row[i - 1], z);
    return row;
  });
  const want = [0, 0], have = [0, 0];
  let target = 0, sum = 0;
  for (const v of p) {
    target += v;
    for (let k = 0; k < 2; k++) want[k] = (want[k] + power[k][v]) % mod;
  }
  let total = 0, first = 0;
  for (let i = 0; i < n; i++) {
    sum += t[i];
    for (let k = 0; k < 2; k++) have[k] = (have[k] + power[k][t[i]]) % mod;
    if (i >= m) {
      sum -= t[i - m];
      for (let k = 0; k < 2; k++) have[k] = (have[k] - power[k][t[i - m]] + mod) % mod;
    }
    if (i >= m - 1 && (sum - target) % m === 0) {
      const d = (sum - target) / m;
      let ok = true;
      for (let k = 0; k < 2; k++) {
        if (d >= 0) ok = ok && have[k] === times(want[k], power[k][d]);
        else ok = ok && times(have[k], power[k][-d]) === want[k];
      }
      if (ok) {
        total++;
        if (first === 0) first = i - m + 2;
      }
    }
  }
  return [total, first];
}

const [m, n] = data;
console.log(hiddenRoster(m, n, data.slice(2, 2 + m), data.slice(2 + m)).join(" "));
