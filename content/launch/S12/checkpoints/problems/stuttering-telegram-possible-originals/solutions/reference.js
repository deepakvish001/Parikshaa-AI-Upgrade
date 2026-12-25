const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of different originals that could have become s.
function countOriginals(s) {
  const n = s.length;
  const MOD = 2147483647;
  const base = 1000 + Math.floor(Math.random() * 1000000);
  const prefix = new Float64Array(n + 1);
  const power = new Float64Array(n + 1);
  power[0] = 1;
  for (let i = 0; i < n; i++) {
    prefix[i + 1] = (prefix[i] * base + s.charCodeAt(i)) % MOD;
    power[i + 1] = (power[i] * base) % MOD;
  }
  // power[len] can be near 2^31, so split it to keep every product exact
  const times = (a, b) => (((a * (b >>> 16)) % MOD) * 65536 + a * (b & 65535)) % MOD;
  const hash = (a, len) => (prefix[a + len] - times(prefix[a], power[len]) + MOD) % MOD;
  let total = 0;
  for (let len = 1; len <= n >> 1; len++) {
    let anchor = 0;
    const last = n - len;
    while (anchor < last) {
      const other = anchor + len;
      if (s.charCodeAt(anchor) !== s.charCodeAt(other)) {
        anchor += len;
        continue;
      }
      const equal = (i, j, size) => s.charCodeAt(i) === s.charCodeAt(j) && hash(i, size) === hash(j, size);
      let limit = last - anchor;
      let right = 1;
      let step = 1;
      while (right + step <= limit && equal(anchor + right, other + right, step)) {
        right += step;
        step *= 2;
      }
      while (step > 1) {
        step >>= 1;
        if (right + step <= limit && equal(anchor + right, other + right, step)) right += step;
      }
      limit = Math.min(anchor, len);
      let low = 0;
      step = 1;
      while (low + step <= limit && equal(anchor - low - step, other - low - step, step)) {
        low += step;
        step *= 2;
      }
      while (step > 1) {
        step >>= 1;
        if (low + step <= limit && equal(anchor - low - step, other - low - step, step)) low += step;
      }
      if (low + right >= len) total++;
      anchor = (Math.floor((anchor + right) / len) + 1) * len;
    }
  }
  return total;
}

console.log(String(countOriginals(data[0])));
