const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // a[0..n-1]
const ans = 0;   // TODO: the largest total of 2 blocks of days that do not share a day
process.stdout.write(String(ans) + "\n");
