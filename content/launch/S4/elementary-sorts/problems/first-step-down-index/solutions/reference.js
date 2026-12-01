const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const n = Number(data[0]);
// Position i (1-based) is data[i]; data[0] is n.
let ans = 0; // 0 means "no step down": the list is non-decreasing
for (let i = 1; i < n; i++) {
  if (Number(data[i]) > Number(data[i + 1])) { // strictly greater: equal neighbours are fine
    ans = i;
    break; // the first step down is the answer
  }
}
process.stdout.write(ans + "\n");
