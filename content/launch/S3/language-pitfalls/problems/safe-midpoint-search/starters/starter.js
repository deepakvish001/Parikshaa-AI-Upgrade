// The template: read all of stdin, 1 call per question, answers joined once.
// n reaches 2^63 - 1, past 2^53: read it with BigInt(...), not Number(...).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function side(n, e) {
  // TODO: n is a BigInt; return the largest x with x^e <= n
  return 0n;
}

const q = Number(data[0]);
const out = [];
for (let i = 0; i < q; i++) out.push(side(BigInt(data[1 + 2 * i]), Number(data[2 + 2 * i])).toString());
process.stdout.write(out.join("\n") + "\n");
