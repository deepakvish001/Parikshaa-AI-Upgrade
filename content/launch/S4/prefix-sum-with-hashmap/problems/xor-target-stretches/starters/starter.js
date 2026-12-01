const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], x = data[1];
const a = data.slice(2, 2 + n);   // a[0..n-1], the codes of bulbs 1..n
let ans = 0;
// TODO: count the stretches whose XOR is x
process.stdout.write(ans + "\n");
