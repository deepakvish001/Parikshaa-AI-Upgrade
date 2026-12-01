const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const w = Number(data[0]), q = Number(data[1]);
// x * x can reach 10^16, above 2^53, so the square is done in BigInt; the numbers themselves fit.
const half = 10n ** BigInt(w / 2), size = 10n ** BigInt(w);
const out = [];
for (let k = 0; k < q; k++) {
  let x = Number(data[2 + k]);
  const first = new Map();   // number -> step at which it was first shown
  let step = 0;
  while (!first.has(x)) {
    first.set(x, step);
    const b = BigInt(x);
    x = Number(b * b / half % size);
    step++;
  }
  out.push(step + " " + (step - first.get(x)));
}
process.stdout.write(out.join("\n") + "\n");
