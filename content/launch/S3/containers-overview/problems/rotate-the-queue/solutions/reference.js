// k can be up to 10^18, past 2^53, so it is read as a BigInt. The line starts at index shift.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const m = Number(data[1]);
const names = data.slice(2, 2 + n);
const N = BigInt(n);
let shift = 0n;
for (let i = 0; i < m; i++) shift = (shift + (BigInt(data[2 + n + i]) % N)) % N;
const s = Number(shift);
process.stdout.write(names.slice(s).concat(names.slice(0, s)).join(" ") + "\n");
