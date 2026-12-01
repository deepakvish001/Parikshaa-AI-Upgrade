const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const s = data[1];
// pre = good - bad stays between -n and n, so an array indexed by pre + off replaces the map.
// firstAt[v] = -2 means "not seen yet"; the empty prefix has the index -1.
const off = n + 1;
const firstAt = new Int32Array(2 * n + 3).fill(-2);
firstAt[off] = -1;
let pre = 0, best = 0;
for (let i = 0; i < n; i++) {
  pre += s[i] === "G" ? 1 : -1;
  if (pre > 0) {
    best = i + 1;
  } else if (firstAt[pre - 1 + off] !== -2) {
    best = Math.max(best, i - firstAt[pre - 1 + off]);
  }
  if (firstAt[pre + off] === -2) firstAt[pre + off] = i;
}
process.stdout.write(best + "\n");
