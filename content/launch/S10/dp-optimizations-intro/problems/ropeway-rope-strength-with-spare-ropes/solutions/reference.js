const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Levels 1..n, k ropes, a hours when a rope holds, b hours when it snaps. Return the hours that are always enough.
function quickestTest(n, k, a, b) {
  const need = n + 1;
  const longest = Math.max(a, b);
  const size = longest + 1;
  const seen = [];
  for (let c = 0; c <= k; c++) seen.push(new Array(size).fill(1));
  let t = 0;
  while (seen[k][t % size] < need) {
    t++;
    const now = t % size;
    for (let c = 1; c <= k; c++) {
      let total = 1;
      if (t >= longest) total = Math.min(need, seen[c][(t - a) % size] + seen[c - 1][(t - b) % size]);
      seen[c][now] = total;
    }
  }
  return t;
}

console.log(String(quickestTest(data[0], data[1], data[2], data[3])));
