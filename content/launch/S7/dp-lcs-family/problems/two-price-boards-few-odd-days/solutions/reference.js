const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function almostSame(a, b, k) {
  const n = a.length;
  const m = b.length;
  let best = 0;
  for (let shift = -(n - 1); shift < m; shift++) {
    const i = Math.max(0, -shift);
    const j = Math.max(0, shift);
    const len = Math.min(n - i, m - j);
    let odd = 0;
    let left = 0;
    for (let right = 0; right < len; right++) {
      if (a[i + right] !== b[j + right]) odd++;
      while (odd > k) {
        if (a[i + left] !== b[j + left]) odd--;
        left++;
      }
      if (right - left + 1 > best) best = right - left + 1;
    }
  }
  return best;
}

console.log(almostSame(data[1], data[2], Number(data[0])));
