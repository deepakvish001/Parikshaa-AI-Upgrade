const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, n + 2);   // a[0..n], every value in 1..n
const ans = 0;   // TODO: the token number that appears more than once
process.stdout.write(ans + "\n");
