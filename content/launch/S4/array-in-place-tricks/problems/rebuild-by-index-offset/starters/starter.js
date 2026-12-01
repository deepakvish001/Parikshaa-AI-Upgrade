const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // a[i] = the seat the student in seat i moves to
// TODO: turn a into b, where b[i] = a[a[i]], and print it on 1 line
process.stdout.write("\n");
