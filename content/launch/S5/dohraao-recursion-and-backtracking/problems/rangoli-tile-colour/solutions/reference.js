const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// r and c can be up to 2^60, past 2^53, so they are BigInt values.
function tileColour(k, r, c) {
  // Base case: the level-0 pattern is one dark tile.
  if (k === 0) return "D";
  // Four copies of level k - 1, each half wide.
  const half = 1n << BigInt(k - 1);
  const flip = r > half && c > half;
  // Move (r, c) into its copy.
  const nr = r > half ? r - half : r;
  const nc = c > half ? c - half : c;
  // Leap of faith: the smaller pattern gives the colour inside the copy.
  const inner = tileColour(k - 1, nr, nc);
  if (flip) return inner === "D" ? "L" : "D";
  return inner;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const k = Number(data[1 + 3 * q]);
  const r = BigInt(data[2 + 3 * q]);
  const c = BigInt(data[3 + 3 * q]);
  out.push(tileColour(k, r, c));
}
process.stdout.write(out.join("\n") + "\n");
