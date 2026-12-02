const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);
// TODO: print "YES k" with the smallest position k that works, or "NO"
process.stdout.write("NO\n");
