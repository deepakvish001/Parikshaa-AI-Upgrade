const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((t) => t.length > 0);
const n = Number(data[0]);
const s = data[1];
// swaps reach 10^10, far below 2^53, so a plain JavaScript number is exact
let ones = 0;
let swaps = 0;
for (let i = 0; i < n; i++) {
  if (s[i] === "1") ones++;
  else swaps += ones; // this 0 must pass every 1 to its left
}
process.stdout.write(swaps + "\n");
