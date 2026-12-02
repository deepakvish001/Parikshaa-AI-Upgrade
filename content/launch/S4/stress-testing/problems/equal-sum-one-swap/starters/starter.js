const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], m = data[pos++];
const a = data.slice(pos, pos + n);
const b = data.slice(pos + n, pos + n + m);
const ans = "0 0";   // TODO: a pair "i j" whose swap makes the totals equal, or -1
process.stdout.write(ans + "\n");
