const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return how many stretches of s can be erased.
function countErasable(s, m) {
  const seen = new Map([[1, 1]]);
  let sign = 1;
  let shift = 0;
  let total = 0;
  for (const ch of s) {
    if (ch === "R") shift = (shift + sign + m) % m;
    sign = -sign;
    const key = 2 * shift + (sign > 0 ? 1 : 0);
    const here = seen.get(key) || 0;
    total += here;
    seen.set(key, here + 1);
  }
  return total;
}

console.log(String(countErasable(data[2], Number(data[1]))));
