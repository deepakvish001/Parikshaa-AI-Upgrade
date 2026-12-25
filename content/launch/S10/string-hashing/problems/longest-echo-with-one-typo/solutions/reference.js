const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const P = 2147483647;
const mulmod = (a, b) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

// Return [L, start] of the first echo of the largest half, or [0, 0].
function longestEcho(text) {
  const n = text.length;
  const base = 500 + Math.floor(Math.random() * (P - 1000));
  const h = [0];
  const pw = [1];
  for (let i = 0; i < n; i++) {
    h.push((mulmod(h[i], base) + text.charCodeAt(i)) % P);
    pw.push(mulmod(pw[i], base));
  }
  const same = (x, y, len) =>
    (h[x + len] + P - mulmod(h[x], pw[len])) % P === (h[y + len] + P - mulmod(h[y], pw[len])) % P;
  const longest = (cap, equal) => {
    let lo = 1;
    let hi = cap;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (equal(mid)) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  };
  const ahead = (x, y, cap) => (cap <= 0 || text[x] !== text[y] ? 0 : longest(cap, (k) => same(x, y, k)));
  const behind = (x, y, cap) => (cap <= 0 || text[x - 1] !== text[y - 1] ? 0 : longest(cap, (k) => same(x - k, y - k, k)));
  for (let half = Math.floor(n / 2); half >= 1; half--) {
    for (let x = 0; x < n - half; x += half) {
      const y = x + half;
      const right = Math.min(half, n - y);
      const left = Math.min(half, x);
      const f0 = ahead(x, y, right);
      const f1 = f0 === right ? f0 : f0 + 1 + ahead(x + f0 + 1, y + f0 + 1, right - f0 - 1);
      const b0 = behind(x, y, left);
      const b1 = b0 === left ? b0 : b0 + 1 + behind(x - b0 - 1, y - b0 - 1, left - b0 - 1);
      let best = -1;
      let d = Math.min(b0, half - 1);
      if (d >= half - f1) best = d;
      d = Math.min(b1, half - 1);
      if (d >= half - f0 && d > best) best = d;
      if (best >= 0) return [half, x - best + 1];
    }
  }
  return [0, 0];
}

console.log(longestEcho(data[1]).join(" "));
