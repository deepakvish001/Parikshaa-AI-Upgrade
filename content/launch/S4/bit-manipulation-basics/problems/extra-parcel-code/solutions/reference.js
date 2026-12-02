const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
// Codes go up to 10^18, past the exact range of a JavaScript number (2^53), so use BigInt.
const n = Number(data[0]);
let acc = 0n;
for (let k = 1; k <= 2 * n + 1; k++) acc ^= BigInt(data[k]); // codes in both lists cancel
process.stdout.write(acc.toString() + "\n");
