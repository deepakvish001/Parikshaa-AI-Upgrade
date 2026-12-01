const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // a[i] = the ward of trip i + 1, in 1..n
// TODO: count the trips of every ward 1..n and print the n counts on 1 line
process.stdout.write("\n");
