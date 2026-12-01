const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const d = Int32Array.from(data.slice(1, 1 + n)).sort();   // typed array: sorts by value
const found = [];
for (let i = 0; i + 2 < n; i++) {
  if (i > 0 && d[i] === d[i - 1]) continue;
  let l = i + 1, r = n - 1;
  while (l < r) {
    const s = d[i] + d[l] + d[r];
    if (s < 0) {
      l++;
    } else if (s > 0) {
      r--;
    } else {
      found.push(d[i] + " " + d[l] + " " + d[r]);
      l++;
      r--;
      while (l < r && d[l] === d[l - 1]) l++;
      while (l < r && d[r] === d[r + 1]) r--;
    }
  }
}
process.stdout.write([String(found.length)].concat(found).join("\n") + "\n");
