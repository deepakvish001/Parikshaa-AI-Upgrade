const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const h = data.slice(1, 1 + n);
let count = 0;
// TODO: the most checkpoints whose steps go up and down in turn
process.stdout.write(count + "\n");
