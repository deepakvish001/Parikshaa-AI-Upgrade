const s = require("fs").readFileSync(0, "utf8").trim();
// Return [length, start of the middle copy (1-based)], or [0, 0].
function bestMotif(s) {
  const n = s.length;
  const z = new Int32Array(n);
  for (let i = 1, left = 0, right = 0; i < n; i++) {
    let k = 0;
    if (i < right) k = Math.min(right - i, z[i - left]);
    while (i + k < n && s[k] === s[i + k]) k++;
    z[i] = k;
    if (i + k > right) { left = i; right = i + k; }
  }
  const third = Math.floor(n / 3);
  let low = third + 1, high = third, widest = 0;
  for (let len = third; len >= 1; len--) {
    while (low > len) widest = Math.max(widest, z[--low]);
    while (high < n - 2 * len) widest = Math.max(widest, z[++high]);
    if (z[n - len] === len && widest >= len) {
      for (let start = len; start <= n - 2 * len; start++)
        if (z[start] >= len) return [len, start + 1];
    }
  }
  return [0, 0];
}
console.log(bestMotif(s).join(" "));
