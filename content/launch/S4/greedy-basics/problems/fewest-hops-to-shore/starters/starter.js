const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const a = data.slice(1, 1 + n);   // a[i]: the longest jump from stone i (0-based)
let jumps = 0;
// TODO: the fewest jumps from the first stone to the last one, or -1
process.stdout.write(jumps + "\n");
