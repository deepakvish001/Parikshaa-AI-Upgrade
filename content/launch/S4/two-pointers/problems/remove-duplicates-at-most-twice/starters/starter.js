const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
const c = data.slice(1, 1 + n);
let w = 0;
// TODO: keep each card number at most 2 times, in place, in order; w = entries kept
process.stdout.write(w + "\n" + c.slice(0, w).join(" ") + "\n");
