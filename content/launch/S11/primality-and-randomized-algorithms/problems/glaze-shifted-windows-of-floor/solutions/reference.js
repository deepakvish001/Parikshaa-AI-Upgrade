const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

const TOP = 1000000;
const P1 = 1000000007, P2 = 998244353;

function times(a, b, p) {
  return (((a * (b >>> 16)) % p) * 65536 + a * (b & 65535)) % p;
}

function powers(base, p) {
  const out = new Int32Array(TOP + 1);
  out[0] = 1;
  for (let i = 1; i <= TOP; i++) out[i] = times(out[i - 1], base, p);
  return out;
}

function countShifted(pattern, row) {
  const m = pattern.length, n = row.length;
  if (n < m) return 0;
  const one = powers(2 + Math.floor(Math.random() * (P1 - 3)), P1);
  const two = powers(2 + Math.floor(Math.random() * (P2 - 3)), P2);
  let want = 0, ha = 0, hb = 0, s = 0, wa = 0, wb = 0;
  for (const c of pattern) {
    want += c;
    ha = (ha + one[c]) % P1;
    hb = (hb + two[c]) % P2;
  }
  for (let i = 0; i < m; i++) {
    s += row[i];
    wa = (wa + one[row[i]]) % P1;
    wb = (wb + two[row[i]]) % P2;
  }
  let total = 0;
  for (let start = 0; start + m <= n; start++) {
    if (start) {
      const inn = row[start + m - 1], out = row[start - 1];
      s += inn - out;
      wa = (wa + one[inn] - one[out] + P1) % P1;
      wb = (wb + two[inn] - two[out] + P2) % P2;
    }
    const diff = s - want;
    if (diff % m !== 0) continue;
    const d = diff / m;
    const up = d > 0 ? d : 0, down = d < 0 ? -d : 0;
    if (times(wa, one[down], P1) === times(ha, one[up], P1) && times(wb, two[down], P2) === times(hb, two[up], P2)) total++;
  }
  return total;
}

const m = data[0];
console.log(countShifted(data.slice(2, 2 + m), data.slice(2 + m)));
