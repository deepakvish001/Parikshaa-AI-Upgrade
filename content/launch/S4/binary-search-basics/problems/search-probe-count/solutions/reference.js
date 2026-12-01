const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const q = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const out = [];
for (let k = 0; k < q; k++) {
  const x = Number(data[2 + n + k]);
  let lo = 0;
  let hi = n - 1;
  let looks = 0;
  while (lo <= hi) {
    const mid = lo + Math.floor((hi - lo) / 2);
    looks++; // found or not, this middle was looked at
    if (a[mid] === x) break;
    if (a[mid] < x) lo = mid + 1;
    else hi = mid - 1;
  }
  out.push(looks);
}
process.stdout.write(out.join("\n") + "\n");
