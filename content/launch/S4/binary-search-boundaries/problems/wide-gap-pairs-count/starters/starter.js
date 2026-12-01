const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], d = data[1];
const a = data.slice(2, 2 + n);   // joining days, non-decreasing
let cnt = 0;
// TODO: count the pairs i < j with a[j] - a[i] >= d
process.stdout.write(cnt + "\n");
