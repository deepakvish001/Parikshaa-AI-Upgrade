// k can be 10^18, above Number.MAX_SAFE_INTEGER (2^53 - 1), so k mod n is taken with BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const r = Number(BigInt(data[1]) % BigInt(n));
const out = new Array(n);
for (let j = 0; j < n; j++) out[j] = data[2 + ((r + j) % n)];
process.stdout.write(out.join(" ") + "\n");
