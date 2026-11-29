// f[v] = how many visitors wear badge v. A typed array of 10^6 + 1 ints is about 4 MB.
// The answer is at most about 2 * 10^10, well below 2^53, so plain Numbers are exact here.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAXB = 1000000;
const n = Number(data[0]);
const f = new Int32Array(MAXB + 1);
let top = 0;
for (let i = 0; i < n; i++) {
  const x = Number(data[1 + i]);
  f[x]++;
  if (x > top) top = x;
}
let pairs = 0;
for (let v = 1; v <= top; v++) {
  if (f[v] >= 2) pairs += (f[v] * (f[v] - 1)) / 2;
}
process.stdout.write(String(pairs) + "\n");
