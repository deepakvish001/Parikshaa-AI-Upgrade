const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const P = 2147483647;
const mulmod = (a, b) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

// queries[i] = [a, b, m]. Return one answer for each query.
function missedLetter(page, queries) {
  const n = page.length;
  const base = 500 + Math.floor(Math.random() * (P - 1000));
  const h = new Array(n + 1).fill(0);
  const pw = new Array(n + 1).fill(1);
  for (let i = 0; i < n; i++) {
    h[i + 1] = (mulmod(h[i], base) + page.charCodeAt(i)) % P;
    pw[i + 1] = mulmod(pw[i], base);
  }
  const get = (from, len) => (h[from + len] + P - mulmod(h[from], pw[len])) % P;
  const longest = (m, same) => {
    let lo = 0;
    let hi = m;
    while (lo < hi) {
      const mid = (lo + hi + 1) >> 1;
      if (same(mid)) lo = mid;
      else hi = mid - 1;
    }
    return lo;
  };
  return queries.map(([a, b, m]) => {
    const x = a - 1;
    const y = b - 1;
    const p = longest(m, (k) => get(x, k) === get(y, k));
    const t = longest(m, (k) => get(x + m + 1 - k, k) === get(y + m - k, k));
    return Math.max(0, p + t - m + 1);
  });
}

const q = Number(data[1]);
const queries = [];
for (let k = 0; k < q; k++) queries.push([Number(data[3 + 3 * k]), Number(data[4 + 3 * k]), Number(data[5 + 3 * k])]);
console.log(missedLetter(data[2], queries).join("\n"));
