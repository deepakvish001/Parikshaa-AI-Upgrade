const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]), q = Number(data[1]);
const a = new Array(n); // line p of the register is a[p - 1]
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const out = [];
for (let k = 0; k < q; k++) {
  const x = Number(data[2 + n + k]);
  // Part 1, doubling: look at lines 1, 2, 4, 8, ... until a number >= x or the line is past n.
  let looks = 0;
  let p = 1;
  while (p <= n) {
    looks++;
    if (a[p - 1] >= x) break;
    p *= 2;
  }
  // Part 2, the plain search on lines p / 2 + 1 .. min(p, n), exactly as the statement writes it.
  let lo = Math.floor(p / 2) + 1, hi = Math.min(p, n);
  let pos = -1;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    looks++;
    if (a[mid - 1] === x) {
      pos = mid;
      break;
    }
    if (a[mid - 1] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  out.push(pos + " " + looks);
}
process.stdout.write(out.join("\n") + "\n");
