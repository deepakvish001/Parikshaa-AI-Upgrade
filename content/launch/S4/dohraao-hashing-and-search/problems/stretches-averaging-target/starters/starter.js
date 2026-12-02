const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], k = data[pos++];
const a = [];
for (let i = 0; i < n; i++) a.push(data[pos++]);
let ans = 0;
// TODO: count the stretches of trips whose average is exactly k
process.stdout.write(ans + "\n");
