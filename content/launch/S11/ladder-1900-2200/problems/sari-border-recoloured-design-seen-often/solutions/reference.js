const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [L, start] with start counted from 1.
function longestDesign(k, c) {
  const n = c.length;
  const M1 = 67108859, M2 = 67108837, B = 131101;
  const prev = new Int32Array(n).fill(-1);
  const after = new Int32Array(n).fill(n);
  const last = new Map();
  for (let i = 0; i < n; i++) {
    const at = last.get(c[i]);
    if (at !== undefined) {
      prev[i] = at;
      after[at] = i;
    }
    last.set(c[i], i);
  }
  const p1 = [1], p2 = [1];
  for (let i = 1; i <= n; i++) {
    p1.push((p1[i - 1] * B) % M1);
    p2.push((p2[i - 1] * B) % M2);
  }
  const firstPlace = (size) => {
    let h1 = 0, h2 = 0;
    for (let i = 0; i < size; i++) {
      const v = prev[i] >= 0 ? i - prev[i] : 0;
      h1 = (h1 * B + v) % M1;
      h2 = (h2 * B + v) % M2;
    }
    const keys = [];
    const count = new Map();
    for (let left = 0; left + size <= n; left++) {
      const key = h1 * M2 + h2;
      keys.push(key);
      count.set(key, (count.get(key) || 0) + 1);
      const right = left + size;
      if (right === n) break;
      const j = after[left];
      if (j < right) {
        h1 = (h1 - (((j - left) * p1[right - 1 - j]) % M1) + M1) % M1;
        h2 = (h2 - (((j - left) * p2[right - 1 - j]) % M2) + M2) % M2;
      }
      const add = prev[right] > left ? right - prev[right] : 0;
      h1 = (h1 * B + add) % M1;
      h2 = (h2 * B + add) % M2;
    }
    return keys.findIndex((key) => count.get(key) >= k);
  };
  let low = 1, high = n - k + 1;
  while (low < high) {
    const mid = (low + high + 1) >> 1;
    if (firstPlace(mid) >= 0) low = mid;
    else high = mid - 1;
  }
  return [low, firstPlace(low) + 1];
}

console.log(longestDesign(data[1], data.slice(2)).join(" "));
