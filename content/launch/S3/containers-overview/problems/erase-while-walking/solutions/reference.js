// Values are at most 2 * 10^6 after doubling, so Number is exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const d = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
// filter builds the kept items in 1 pass. splice(i, 1) inside a loop would shift the rest each time.
const kept = a.filter((x) => x % d !== 0);
const show = (v) => (v.length === 0 ? "EMPTY" : v.join(" "));
const lines = [String(n - kept.length), show(kept)];
for (let i = 0; i < kept.length; i++) if (kept[i] % 2 === 0) kept[i] *= 2;
lines.push(show(kept));
process.stdout.write(lines.join("\n") + "\n");
