const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0], m = data[1];
// stall (i, j) is data[2 + i * m + j]
const out = [];
// TODO: push "row column" (1-based) for every fair stall, in row-major order
if (out.length === 0) out.push("NONE");
process.stdout.write(out.join("\n") + "\n");
