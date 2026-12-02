const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((x) => x.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const a = new Array(n);
  let total = 0;
  for (let i = 0; i < n; i++) {
    a[i] = Number(data[pos++]);
    total += a[i];
  }
  // Every block except the whole strip lies inside a[0..n-2] or inside a[1..n-1]. All sums stay
  // below 2 * 10^14 in size, inside the exact range of a JavaScript number.
  let best = a[0];
  for (const [lo, hi] of [[0, n - 2], [1, n - 1]]) {
    let cur = 0;
    for (let i = lo; i <= hi; i++) {
      cur = Math.max(a[i], cur + a[i]);
      if (cur > best) best = cur;
    }
  }
  out.push(total > best ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
