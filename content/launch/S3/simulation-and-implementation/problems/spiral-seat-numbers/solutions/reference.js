// n * m reaches 10^18, far past 2^53, so every seat number is a BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);
const m = BigInt(data[1]);
const q = Number(data[2]);
const min = (a, b) => (a < b ? a : b);
const before = (d) => n * m - (n - 2n * d) * (m - 2n * d);
const out = [];
let pos = 3;
for (let i = 0; i < q; i++) {
  if (data[pos] === "P") {
    const r = BigInt(data[pos + 1]);
    const c = BigInt(data[pos + 2]);
    pos += 3;
    const d = min(min(r - 1n, c - 1n), min(n - r, m - c));
    const h = n - 2n * d, w = m - 2n * d, top = d + 1n, left = d + 1n, bottom = n - d, right = m - d;
    let off;
    if (r === top) off = c - left;
    else if (c === right) off = w - 1n + (r - top);
    else if (r === bottom) off = w - 1n + (h - 1n) + (right - c);
    else off = 2n * (w - 1n) + (h - 1n) + (bottom - r);
    out.push(String(before(d) + off + 1n));
  } else {
    const k = BigInt(data[pos + 1]);
    pos += 2;
    let lo = 0n;
    let hi = (min(n, m) - 1n) / 2n;
    while (lo < hi) {
      const mid = (lo + hi + 1n) / 2n;
      if (before(mid) < k) lo = mid;
      else hi = mid - 1n;
    }
    const d = lo;
    const o = k - 1n - before(d);
    const h = n - 2n * d, w = m - 2n * d, top = d + 1n, left = d + 1n, bottom = n - d, right = m - d;
    let rr, cc;
    if (o <= w - 1n) { rr = top; cc = left + o; }
    else if (o <= w - 1n + (h - 1n)) { rr = top + o - (w - 1n); cc = right; }
    else if (o <= 2n * (w - 1n) + (h - 1n)) { rr = bottom; cc = right - (o - (w - 1n) - (h - 1n)); }
    else { rr = bottom - (o - 2n * (w - 1n) - (h - 1n)); cc = left; }
    out.push(`${rr} ${cc}`);
  }
}
process.stdout.write(out.join("\n") + "\n");
