const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [smallest cost, stamp length]; length 0 means everything is painted.
function cheapestStamp(s, a, b) {
  const n = s.length;
  const z = new Int32Array(n);
  for (let i = 1, left = 0, right = 0; i < n; i++) {
    let k = i < right ? Math.min(right - i, z[i - left]) : 0;
    while (i + k < n && s[k] === s[i + k]) k++;
    z[i] = k;
    if (i + k > right) {
      left = i;
      right = i + k;
    }
  }
  z[0] = n;
  const head = new Int32Array(n + 1).fill(-1);
  const link = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    link[i] = head[z[i]];
    head[z[i]] = i;
  }
  const before = new Int32Array(n + 1);
  const after = new Int32Array(n + 1);
  const gaps = new Int32Array(n + 1);
  for (let i = 0; i <= n; i++) {
    before[i] = i - 1;
    after[i] = i + 1;
  }
  gaps[1] = n;
  let wide = n;
  let width = n;
  let best = n * b;
  let length = 0;
  for (let size = 1; size <= n; size++) {
    wide -= gaps[size];
    width -= gaps[size] * size;
    for (let i = head[size - 1]; i >= 0; i = link[i]) {
      const p = before[i];
      const q = after[i];
      const changed = [i - p, q - i, q - p];
      for (let x = 0; x < 3; x++) {
        const gap = changed[x];
        const sign = x === 2 ? 1 : -1;
        gaps[gap] += sign;
        if (gap > size) {
          wide += sign;
          width += sign * gap;
        }
      }
      after[p] = q;
      before[q] = p;
    }
    const cost = a * size + b * (width - wide * size);
    if (cost < best) {
      best = cost;
      length = size;
    }
  }
  return [best, length];
}

console.log(cheapestStamp(data[3], Number(data[1]), Number(data[2])).join(" "));
