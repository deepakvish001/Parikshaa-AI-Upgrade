const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// queries holds [l, r], 1-based. Return one count per query.
function fewestZones(a, d, queries) {
  const n = a.length;
  const levels = 32 - Math.clz32(n);
  const top = [Int32Array.from(a)];
  const bottom = [Int32Array.from(a)];
  for (let k = 1; k < levels; k++) {
    const half = 1 << (k - 1);
    const hi = new Int32Array(n);
    const lo = new Int32Array(n);
    for (let i = 0; i + 2 * half <= n; i++) {
      hi[i] = Math.max(top[k - 1][i], top[k - 1][i + half]);
      lo[i] = Math.min(bottom[k - 1][i], bottom[k - 1][i + half]);
    }
    top.push(hi);
    bottom.push(lo);
  }
  const jump = [new Int32Array(n + 1).fill(n)];
  for (let i = 0; i < n; i++) {
    let at = i;
    let high = a[i];
    let low = a[i];
    for (let k = levels - 1; k >= 0; k--) {
      if (at + (1 << k) > n) continue;
      const x = Math.max(high, top[k][at]);
      const y = Math.min(low, bottom[k][at]);
      if (x - y <= d) {
        at += 1 << k;
        high = x;
        low = y;
      }
    }
    jump[0][i] = at;
  }
  for (let k = 1; k < levels; k++) jump.push(jump[k - 1].map((j) => jump[k - 1][j]));
  return queries.map(([l, r]) => {
    let at = l - 1;
    let ans = 1;
    for (let k = levels - 1; k >= 0; k--) {
      if (jump[k][at] <= r - 1) {
        at = jump[k][at];
        ans += 1 << k;
      }
    }
    return ans;
  });
}

const [n, q, d] = data;
const a = data.slice(3, 3 + n);
const queries = [];
for (let i = 0; i < q; i++) queries.push([data[3 + n + 2 * i], data[4 + n + 2 * i]]);
console.log(fewestZones(a, d, queries).join("\n"));
