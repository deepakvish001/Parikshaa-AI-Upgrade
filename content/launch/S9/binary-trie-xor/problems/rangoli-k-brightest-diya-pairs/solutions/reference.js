const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function brightestPairs(n, k, codes) {
  const a = Int32Array.from(codes).sort();
  const ones = [];
  for (let j = 0; j < 30; j++) {
    const prefix = new Int32Array(n + 1);
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + ((a[i] >> j) & 1);
    ones.push(prefix);
  }
  // [s, e, l, r]: every code in s..e-1 can pair with every code in l..r-1
  let blocks = [[0, n, 0, n]];
  let need = 2 * k;
  let fixed = 0;
  let total = 0n;
  for (let b = 29; b >= 0; b--) {
    const bits = ones[b];
    const diff = [];
    const same = [];
    for (const [s, e, l, r] of blocks) {
      const m = e - (bits[e] - bits[s]);
      const w = r - (bits[r] - bits[l]);
      if (s < m) {
        if (w < r) diff.push([s, m, w, r]);
        if (l < w) same.push([s, m, l, w]);
      }
      if (m < e) {
        if (l < w) diff.push([m, e, l, w]);
        if (w < r) same.push([m, e, w, r]);
      }
    }
    let count = 0;
    for (const [s, e, l, r] of diff) count += (e - s) * (r - l);
    if (count >= need) {
      fixed |= 1 << b;
      blocks = diff;
    } else {
      need -= count;
      total += BigInt(count) * BigInt(fixed | (1 << b));
      for (let j = 0; j < b; j++) {
        const q = ones[j];
        let c = 0;
        for (const [s, e, l, r] of diff) {
          const x = q[e] - q[s];
          const y = q[r] - q[l];
          c += x * (r - l - y) + (e - s - x) * y;
        }
        total += BigInt(c) << BigInt(j);
      }
      blocks = same;
    }
  }
  total += BigInt(need) * BigInt(fixed);
  return String(total / 2n);
}

console.log(brightestPairs(data[0], data[1], data.slice(2)));
