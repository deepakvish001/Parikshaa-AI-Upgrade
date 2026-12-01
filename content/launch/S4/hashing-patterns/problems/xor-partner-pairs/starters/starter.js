const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], x = data[1];
const a = data.slice(2, 2 + n);
let pairs = 0;
// TODO: count the pairs i < j with (a[i] ^ a[j]) === x
process.stdout.write(pairs + "\n");
