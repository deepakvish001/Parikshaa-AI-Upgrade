const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function cubes(x) {
  const half = (x * (x + 1)) / 2;
  return half * half;
}

// Return the sum of k*k*k for l <= k <= r where k is not a multiple of d.
function openSweets(l, r, d) {
  const high = cubes(r) - d * d * d * cubes(Math.floor(r / d));
  const low = cubes(l - 1) - d * d * d * cubes(Math.floor((l - 1) / d));
  return high - low;
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(openSweets(data[1 + 3 * i], data[2 + 3 * i], data[3 + 3 * i]));
}
console.log(out.join("\n"));
