const tok = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const name = tok[0];
const have = [];   // have[c]: pieces of letter 'a' + c (BigInt, they reach 10^12)
for (let c = 0; c < 26; c++) have.push(BigInt(tok[1 + c]));
const w = BigInt(tok[27]);   // blank pieces
let ans = 0n;
// TODO: the most boards that each show the whole name
process.stdout.write(ans.toString() + "\n");
