// The template: read all of stdin, answers joined once.
// k reaches 10^18, past 2^53: read it with BigInt(...), not Number(...).
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function solve(m, s, ks, tx, ty, out) {
  // TODO: ks, tx, ty are BigInt; push "x y" for every k, then the first time on (tx, ty) or -1
}

const m = Number(data[0]);
const q = Number(data[1]);
const ks = data.slice(3, 3 + q).map((v) => BigInt(v));
const out = [];
solve(m, data[2], ks, BigInt(data[3 + q]), BigInt(data[4 + q]), out);
process.stdout.write(out.join("\n") + "\n");
