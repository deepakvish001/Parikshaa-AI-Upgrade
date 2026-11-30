const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The bigger of two numbers. On a tie both are the same, so either is right.
function maxOfTwo(x, y) {
  if (x > y) return x;
  return y;
}

function maxOfThree(a, b, c) {
  let best = maxOfTwo(a, b);
  best = maxOfTwo(best, c);
  return best;
}

const t = Number(data[0]);
const out = [];
let pos = 1;
for (let k = 0; k < t; k++) {
  const a = Number(data[pos]), b = Number(data[pos + 1]), c = Number(data[pos + 2]);
  pos += 3;
  out.push(String(maxOfThree(a, b, c)));
}
process.stdout.write(out.join("\n") + "\n");
