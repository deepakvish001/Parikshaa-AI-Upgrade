const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], k = data[pos++], t = data[pos++];
const a = [0];   // a[1..n]
for (let i = 1; i <= n; i++) a.push(data[pos++]);
const w = t + 1;           // bucket width: 2 readings in 1 bucket differ by at most t
const last = new Map();    // bucket id -> the latest index that fell into it
let ans = "-1";
for (let j = 1; j <= n; j++) {
  const b = Math.floor(a[j] / w);   // rounds down, also for negative readings
  let best = 0;
  for (let nb = b - 1; nb <= b + 1; nb++) {
    const i = last.get(nb);
    if (i === undefined) continue;
    if (j - i <= k && Math.abs(a[i] - a[j]) <= t && i > best) best = i;
  }
  if (best > 0) {
    ans = best + " " + j;
    break;
  }
  last.set(b, j);
}
process.stdout.write(ans + "\n");
