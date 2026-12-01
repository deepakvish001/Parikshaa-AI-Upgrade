// The answer is at most 3000 * 2999 / 2 = 4498500, far below 2^53, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = Int32Array.from(data.slice(1, 1 + n));
let total = 0;
for (let i = 0; i < n; i++) {
  const ai = a[i];
  for (let j = i + 1; j < n; j++) if (ai > a[j]) total++;
}
process.stdout.write(total + "\n");
