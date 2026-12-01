const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // a[0..n-1]
const best = 0;   // TODO: the largest score a[l] - a[l+1] + a[l+2] - ... of a block l..r
process.stdout.write(String(best) + "\n");
