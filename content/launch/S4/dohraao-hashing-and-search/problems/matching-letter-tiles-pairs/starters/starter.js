const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]), m = Number(data[pos++]);
const t = data[pos++];
const teamA = data.slice(pos, pos + n);
const teamB = data.slice(pos + n, pos + n + m);
let ans = 0;
// TODO: count the pairs (a from team A, b from team B) whose tiles together are exactly the tiles of t
process.stdout.write(ans + "\n");
