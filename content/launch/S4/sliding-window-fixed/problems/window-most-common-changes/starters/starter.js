const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1];
const a = data.slice(2, 2 + n);   // a[0..n-1]: tile 1 is a[0]
// TODO: the fewest repaints that make some window of k tiles one colour
const best = 0;
process.stdout.write(String(best) + "\n");
