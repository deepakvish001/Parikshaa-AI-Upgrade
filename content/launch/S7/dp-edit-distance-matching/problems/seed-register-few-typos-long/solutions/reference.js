const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fixesWithin(a, b, k) {
  const n = a.length, m = b.length;
  if (Math.abs(n - m) > k) return -1;
  const off = k + 1;
  let far = new Int32Array(2 * k + 3).fill(-1000000000);
  for (let e = 0; e <= k; e++) {
    const fresh = far.slice();
    for (let d = -e; d <= e; d++) {
      const x = d + off;
      let i = e === 0 ? 0 : Math.max(far[x] + 1, far[x - 1] + 1, far[x + 1]);
      i = Math.min(i, n, m + d);
      if (i < 0 || i - d < 0) continue;
      while (i < n && i - d < m && a[i] === b[i - d]) i++;
      fresh[x] = i;
    }
    far = fresh;
    if (far[n - m + off] >= n) return e;
  }
  return -1;
}

console.log(fixesWithin(words[0], words[1], Number(words[2])));
