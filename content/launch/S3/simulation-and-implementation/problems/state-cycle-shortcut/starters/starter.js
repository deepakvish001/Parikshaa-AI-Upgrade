// The template: read all of stdin, 1 call per test case, answers joined once.
// k reaches 10^18, past 2^53: read it with BigInt(...), not Number(...).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function solve(trays, k) {
  // TODO: k is a BigInt; return the tray sizes after k nights, from biggest to smallest
  return [];
}

let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const k = BigInt(data[pos++]);
  const trays = data.slice(pos, pos + n).map(Number);
  pos += n;
  out.push(solve(trays, k).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
