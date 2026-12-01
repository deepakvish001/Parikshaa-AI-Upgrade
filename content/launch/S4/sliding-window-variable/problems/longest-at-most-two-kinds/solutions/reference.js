const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const t = new Array(n);
for (let i = 0; i < n; i++) t[i] = Number(data[1 + i]);
// cnt maps each fruit type in the window l..r to its count; a type is deleted at count 0.
const cnt = new Map();
let best = 0, l = 0;
for (let r = 0; r < n; r++) {
  cnt.set(t[r], (cnt.get(t[r]) || 0) + 1); // grow: tree r joins on the right
  while (cnt.size > 2) { // 3 types: the leftmost tree leaves
    const x = t[l];
    const c = cnt.get(x) - 1;
    if (c === 0) cnt.delete(x);
    else cnt.set(x, c);
    l++;
  }
  if (r - l + 1 > best) best = r - l + 1;
}
process.stdout.write(best + "\n");
