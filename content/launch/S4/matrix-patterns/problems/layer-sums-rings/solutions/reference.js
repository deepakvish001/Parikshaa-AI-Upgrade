const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), m = Number(data[1]);
// One flat array: cell (i, j) is a[i * m + j], 0-based. Ring totals stay under about 2.4 * 10^12,
// far inside the exact range of a JavaScript number (2^53).
const a = new Array(n * m);
for (let t = 0; t < n * m; t++) a[t] = Number(data[2 + t]);
const out = [];
let top = 0, bottom = n - 1, left = 0, right = m - 1;
while (top <= bottom && left <= right) {
  let s = 0;
  for (let j = left; j <= right; j++) s += a[top * m + j];
  for (let i = top + 1; i <= bottom; i++) s += a[i * m + right];
  if (top < bottom) for (let j = right - 1; j >= left; j--) s += a[bottom * m + j];
  if (left < right) for (let i = bottom - 1; i > top; i--) s += a[i * m + left];
  out.push(s);
  top++; bottom--; left++; right--;
}
process.stdout.write(out.join("\n") + "\n");
