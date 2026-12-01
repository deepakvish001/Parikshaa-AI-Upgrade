const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], k = data[pos++], m = data[pos++], r = data[pos++];
const p = data.slice(pos, pos + n);
let count = 0;
// TODO: count the windows of k days in a row whose total leaves remainder r when divided by m
process.stdout.write(String(count) + "\n");
