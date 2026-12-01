const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
const s = data[1];
// first[bal + n] = the first index where boys minus girls was bal (-2 = never);
// the empty start has balance 0 at index -1.
const first = new Int32Array(2 * n + 1).fill(-2);
first[n] = -1;
let bal = 0;
let best = 0;
let start = 0;
for (let i = 0; i < n; i++) {
  bal += s[i] === "B" ? 1 : -1;
  const j = first[bal + n];
  if (j !== -2) {
    if (i - j > best) { // strictly longer: ties keep the earlier group
      best = i - j;
      start = j + 2;
    }
  } else {
    first[bal + n] = i;
  }
}
process.stdout.write(best + " " + start + "\n");
