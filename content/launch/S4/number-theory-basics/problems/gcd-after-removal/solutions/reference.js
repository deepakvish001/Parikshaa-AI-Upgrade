const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);

function gcdOf(x, y) {
  while (y !== 0) {
    const t = x % y;
    x = y;
    y = t;
  }
  return x;
}

// a[1..n]; pre[i] = gcd(a[1..i]), suf[i] = gcd(a[i..n]). The empty gcd is 0. Values are at most
// 10^9, exact as JavaScript numbers.
const a = new Array(n + 2).fill(0);
for (let i = 1; i <= n; i++) a[i] = Number(data[i]);
const pre = new Array(n + 2).fill(0);
const suf = new Array(n + 2).fill(0);
for (let i = 1; i <= n; i++) pre[i] = gcdOf(pre[i - 1], a[i]);
for (let i = n; i >= 1; i--) suf[i] = gcdOf(suf[i + 1], a[i]);
const res = new Array(n);
let bestI = 0;
let bestG = 0;
for (let i = 1; i <= n; i++) {
  const g = gcdOf(pre[i - 1], suf[i + 1]);
  res[i - 1] = g;
  if (g > bestG) {
    bestG = g;
    bestI = i;
  }
}
process.stdout.write(res.join(" ") + "\n" + bestI + " " + bestG + "\n");
