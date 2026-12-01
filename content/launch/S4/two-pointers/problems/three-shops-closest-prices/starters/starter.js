const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1], p = data[2];
const a = data.slice(3, 3 + n);
const b = data.slice(3 + n, 3 + n + m);
const c = data.slice(3 + n + m, 3 + n + m + p);
// TODO: the smallest gap and the chosen prices x, y, z
const best = 0, x = 0, y = 0, z = 0;
process.stdout.write(best + "\n" + x + " " + y + " " + z + "\n");
