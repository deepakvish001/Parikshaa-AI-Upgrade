const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestFill(L, w) {
  const can = new Uint8Array(L + 1);
  can[0] = 1;
  for (const x of w)
    for (let t = L; t >= x; t--) if (can[t - x]) can[t] = 1;
  let best = L;
  while (!can[best]) best--;
  return best;
}

console.log(longestFill(data[1], data.slice(2)));
