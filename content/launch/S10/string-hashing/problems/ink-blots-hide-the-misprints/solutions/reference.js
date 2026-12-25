const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const P = 2147483647;
const mulmod = (a, b) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

// Return [number of good starts, smallest good start or 0].
function blotMatches(proof, line, k, w) {
  const n = proof.length;
  const m = line.length;
  const base = 500 + Math.floor(Math.random() * (P - 1000));
  const pw = [1];
  const hp = [0];
  const hl = [0];
  for (let i = 0; i < n; i++) {
    pw.push(mulmod(pw[i], base));
    hp.push((mulmod(hp[i], base) + proof.charCodeAt(i)) % P);
  }
  for (let i = 0; i < m; i++) hl.push((mulmod(hl[i], base) + line.charCodeAt(i)) % P);
  const same = (at, j, len) =>
    (hp[at + len] + P - mulmod(hp[at], pw[len])) % P === (hl[j + len] + P - mulmod(hl[j], pw[len])) % P;
  let total = 0;
  let first = 0;
  for (let i = 0; i + m <= n; i++) {
    let j = 0;
    let left = k;
    let good = true;
    while (j < m) {
      const at = i + j;
      if (proof[at] === line[j]) {
        let lo = 1;
        let hi = m - j;
        if (same(at, j, hi)) break;
        hi--;
        while (lo < hi) {
          const mid = (lo + hi + 1) >> 1;
          if (same(at, j, mid)) lo = mid;
          else hi = mid - 1;
        }
        j += lo;
      }
      if (left === 0) {
        good = false;
        break;
      }
      left--;
      j += w;
    }
    if (good) {
      total++;
      if (!first) first = i + 1;
    }
  }
  return [total, first];
}

console.log(blotMatches(data[4], data[5], Number(data[2]), Number(data[3])).join(" "));
