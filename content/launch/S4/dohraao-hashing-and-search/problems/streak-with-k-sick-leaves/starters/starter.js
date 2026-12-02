const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], k = data[pos++];
const days = [];   // present days, as written
for (let i = 0; i < n; i++) days.push(data[pos++]);
let ans = 0;
// TODO: the longest run of consecutive present days with at most k certificates
process.stdout.write(ans + "\n");
