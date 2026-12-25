const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestLoad(weight, w) {
  const total = weight.reduce((a, b) => a + b, 0);
  const can = new Uint8Array(total + 1);
  can[0] = 1;
  for (const x of weight)
    for (let s = total; s >= x; s--) can[s] |= can[s - x];
  for (let s = w; s <= total; s++)
    if (can[s]) return s;
  return -1;
}

console.log(smallestLoad(data.slice(2), data[1]));
