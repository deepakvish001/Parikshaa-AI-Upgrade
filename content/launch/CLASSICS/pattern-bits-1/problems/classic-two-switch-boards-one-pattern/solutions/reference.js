const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the fewest moves so that a OR b becomes c.
function minFlips(a, b, c) {
  let flips = 0;
  while (a || b || c) {
    const x = a & 1, y = b & 1, z = c & 1;
    flips += z ? 1 - (x | y) : x + y;
    a >>= 1;
    b >>= 1;
    c >>= 1;
  }
  return flips;
}

const out = [];
for (let k = 0; k < data[0]; k++) out.push(minFlips(data[1 + 3 * k], data[2 + 3 * k], data[3 + 3 * k]));
console.log(out.join("\n"));
