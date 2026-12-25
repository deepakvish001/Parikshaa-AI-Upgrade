const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

const M1 = 67108859, M2 = 67108837, BASE = 131101;
function countEchoes(s, g) {
  const n = s.length;
  const p1 = new Float64Array(n + 1), p2 = new Float64Array(n + 1);
  p1[0] = p2[0] = 1;
  for (let i = 1; i <= n; i++) {
    p1[i] = (p1[i - 1] * BASE) % M1;
    p2[i] = (p2[i - 1] * BASE) % M2;
  }
  const prefix = (text) => {
    const a = new Float64Array(n + 1), b = new Float64Array(n + 1);
    for (let i = 0; i < n; i++) {
      a[i + 1] = (a[i] * BASE + text.charCodeAt(i)) % M1;
      b[i + 1] = (b[i] * BASE + text.charCodeAt(i)) % M2;
    }
    return [a, b];
  };
  const forward = prefix(s), backward = prefix([...s].reverse().join(""));
  const matching = (h, a, b, cap) => {
    const x = h[0], y = h[1];
    let low = 0, high = cap;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      let diff = x[a + mid] - x[b + mid] - ((x[a] - x[b]) * p1[mid]);
      let same = diff % M1 === 0;
      if (same) {
        diff = y[a + mid] - y[b + mid] - ((y[a] - y[b]) * p2[mid]);
        same = diff % M2 === 0;
      }
      if (same) low = mid;
      else high = mid - 1;
    }
    return low;
  };
  let total = 0;
  for (let size = 1; size <= Math.floor((n - g) / 2); size++) {
    const d = size + g;
    for (let p = 0; p < n - d; p += size) {
      const fcap = Math.min(size, n - d - p);
      const f1 = matching(forward, p, p + d, fcap);
      const f2 = f1 === fcap ? f1 : f1 + 1 + matching(forward, p + f1 + 1, p + d + f1 + 1, fcap - f1 - 1);
      const bcap = Math.min(p, size - 1);
      const a = n - p, b = n - p - d;
      const b1 = matching(backward, a, b, bcap);
      const b2 = b1 === bcap ? b1 : b1 + 1 + matching(backward, a + b1 + 1, b + b1 + 1, bcap - b1 - 1);
      total += Math.max(0, b1 - Math.max(0, size - f2) + 1);
      total += Math.max(0, b2 - Math.max(b1 + 1, size - f1) + 1);
    }
  }
  return total;
}

console.log(countEchoes(data[2], Number(data[1])));
