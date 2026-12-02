const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function solve(nText) {
  // TODO: nText is n as a string (it can be 10^18, beyond the exact range of a number).
  // Return (1*1 + 2*2 + ... + n*n) mod 1000000007.
  return 0;
}

const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) out.push(String(solve(data[1 + i])));
process.stdout.write(out.join("\n") + "\n");
