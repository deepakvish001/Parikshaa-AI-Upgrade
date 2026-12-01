// Balances stay within 4 * 10^9 and the count within 3.2 * 10^9, far below 2^53,
// so plain numbers are exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const k = Number(data[1]);
const a = new Float64Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
a.sort();
const vals = [];
const cnts = [];
for (const x of a) {
  if (vals.length > 0 && vals[vals.length - 1] === x) cnts[cnts.length - 1]++;
  else {
    vals.push(x);
    cnts.push(1);
  }
}
let ans = 0;
let j = 0;
for (let i = 0; i < vals.length; i++) {
  const c = cnts[i];
  if (k === 0) {
    ans += (c * (c - 1)) / 2;
  } else {
    const target = vals[i] + k;
    while (j < vals.length && vals[j] < target) j++;
    if (j < vals.length && vals[j] === target) ans += c * cnts[j];
  }
}
process.stdout.write(`${ans}\n`);
