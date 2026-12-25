const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// m is a BigInt
function beat(k, m) {
  if (k === 1) return 1;
  const half = 1n << BigInt(k - 2);
  if (m <= half) return beat(k - 1, half + 1n - m);
  if (m === half + 1n) return k;
  return beat(k - 1, m - half);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) out.push(beat(Number(data[1 + 2 * q]), BigInt(data[2 + 2 * q])));
console.log(out.join("\n"));
