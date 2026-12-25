const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the k-th smallest price of a mirror piece, or -1.
function kthCheapest(s, price, k) {
  const n = s.length, size = 2 * n + 1;
  const pre = new Array(n + 1).fill(0);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + price[s.charCodeAt(i) - 97];
  const t = "#" + s.split("").join("#") + "#";
  const d = new Int32Array(size);
  let center = 0, right = 0, total = 0;
  for (let c = 0; c < size; c++) {
    let r = c < right ? Math.min(right - c, d[2 * center - c]) : 0;
    while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] === t[c + r + 1]) r++;
    d[c] = r;
    if (c + r > right) { center = c; right = c + r; }
    total += (r + 1) >> 1;
  }
  if (total < k) return -1;
  let low = 1, high = pre[n];
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    let cheap = 0;
    for (let c = 0; c < size; c++) {
      const first = (c >> 1) + 1, last = (c + d[c]) >> 1;
      if (first > last) continue;
      const limit = Math.floor((mid + pre[c - last] + pre[last]) / 2);
      let a = first, b = last + 1;
      while (a < b) {
        const m = (a + b) >> 1;
        if (pre[m] <= limit) a = m + 1;
        else b = m;
      }
      cheap += a - first;
    }
    if (cheap >= k) high = mid;
    else low = mid + 1;
  }
  return low;
}

const price = data.slice(1, 27).map(Number);
console.log(String(kthCheapest(data[0], price, Number(data[27]))));
