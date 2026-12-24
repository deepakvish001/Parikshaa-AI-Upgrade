const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the largest total at most t with no two neighbouring fields.
function mostWater(n, t, w) {
  let before = new Uint8Array(t + 1);
  let last = new Uint8Array(t + 1);
  before[0] = 1;
  last[0] = 1;
  for (const x of w) {
    const now = last.slice();
    for (let s = x; s <= t; s++) now[s] |= before[s - x];
    before = last;
    last = now;
  }
  let best = t;
  while (!last[best]) best--;
  return best;
}

console.log(mostWater(data[0], data[1], data.slice(2)));
