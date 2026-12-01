// The answer is at most n + 1, so only rolls 1..n+1 need a marker.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
const seen = new Uint8Array(n + 2);
for (let i = 0; i < n; i++) {
  const r = Number(data[1 + i]);
  if (r <= n + 1) seen[r] = 1;
}
let c = 1;
while (seen[c]) c++;
process.stdout.write(c + "\n");
