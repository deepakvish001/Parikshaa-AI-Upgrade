const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], k = data[1], d = data[2];
const a = data.slice(3, 3 + n);   // a[0..n-1]: song 1 is a[0]
// TODO: count the windows of k songs with exactly d different songs
const good = 0;
process.stdout.write(String(good) + "\n");
