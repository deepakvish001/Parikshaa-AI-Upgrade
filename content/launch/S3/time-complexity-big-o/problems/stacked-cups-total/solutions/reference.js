// The answer can be about 1.3 * 10^18, far above Number.MAX_SAFE_INTEGER (2^53 - 1), so use BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = BigInt(data[0]);
const total = (n * (n + 1n) * (n + 2n)) / 6n;
process.stdout.write(total.toString() + "\n");
