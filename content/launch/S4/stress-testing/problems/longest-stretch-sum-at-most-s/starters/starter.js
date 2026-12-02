const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], S = data[pos++];
const a = data.slice(pos, pos + n);
let ans = 0;
// TODO: the length of the longest stretch whose total is at most S
process.stdout.write(ans + "\n");
