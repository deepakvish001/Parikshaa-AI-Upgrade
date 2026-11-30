// All values are at most 2 * 10^6, so plain numbers are exact.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const MAX_V = 1000000;
const n = Number(data[0]);
const target = Number(data[1]);
const seen = new Uint8Array(MAX_V + 1);
let found = false;
for (let i = 0; i < n && !found; i++) {
  const x = Number(data[2 + i]);
  const need = target - x;
  if (need >= 0 && need <= MAX_V && seen[need] === 1) found = true;
  seen[x] = 1;
}
process.stdout.write(found ? "YES\n" : "NO\n");
