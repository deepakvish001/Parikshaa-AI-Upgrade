const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++];
// Every value here stays below 2^53 in size (a seat gets at most 4 * 10^10), so a Number is exact.
// e is the difference of the difference; seats n + 1 and n + 2 only hold clean-up.
const e = new Float64Array(n + 3);
for (let k = 0; k < m; k++) {
  const l = data[pos++], r = data[pos++];
  const length = r - l + 1;
  e[l] += 1;
  e[r + 1] -= length + 1;
  e[r + 2] += length;
}
const out = new Array(n);
let slope = 0, a = 0;
for (let j = 1; j <= n; j++) {
  slope += e[j];   // how much seat j gets more than seat j - 1
  a += slope;      // the laddoos of seat j
  out[j - 1] = a;
}
process.stdout.write(out.join(" ") + "\n");
