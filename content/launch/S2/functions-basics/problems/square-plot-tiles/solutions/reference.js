const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Tiles on a square plot with side x. x is a BigInt: a plain JavaScript number keeps only
// about 15-16 digits exactly, and x * x can have 19 digits.
function square(x) {
  return x * x;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const a = BigInt(data[pos]), b = BigInt(data[pos + 1]);
  pos += 2;
  out.push(String(square(a) + square(b)));
}
process.stdout.write(out.join("\n") + "\n");
