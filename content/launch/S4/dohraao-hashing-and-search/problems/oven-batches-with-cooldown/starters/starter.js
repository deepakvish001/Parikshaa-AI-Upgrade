const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(data[pos++]), c = Number(data[pos++]);
const types = data.slice(pos, pos + n).map(Number);
let ans = 0;
// TODO: the fewest minutes the oven needs to bake all n batches
process.stdout.write(ans + "\n");
