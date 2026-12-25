const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// ks holds BigInt values. Return the friend pairs of one tree for each K (e pairs mean e + 1 members).
function friendTrees(ks) {
  // the sum of the quotients, or a large number if x and y share a factor
  const members = (x, y) => {
    let total = 0n;
    while (y > 0n) {
      total += x / y;
      [x, y] = [y, x % y];
    }
    return x === 1n ? total : 10n ** 18n;
  };
  return ks.map((k) => {
    let middle = (k * 618033988749894848n) / 10n ** 18n;
    if (middle < 1n) middle = 1n;
    let step = 0n, y;
    while (true) {
      y = middle + step;
      if (y >= 1n && y <= k && members(k, y) <= 110n) break;
      step = step > 0n ? -step : 1n - step;
    }
    const moves = [];
    let x = k;
    while (x > 1n) {
      const rest = x - y;
      moves.push(rest < y);
      if (rest >= y) x = rest;
      else [x, y] = [y, rest];
    }
    const edges = [];
    let root = 1, n = 1;
    for (const newRoot of moves.reverse()) {
      n++;
      edges.push([root, n]);
      if (newRoot) root = n;
    }
    return edges;
  });
}

const lines = [];
for (const edges of friendTrees(data.slice(1).map(BigInt))) {
  lines.push(edges.length + 1);
  for (const [u, v] of edges) lines.push(`${u} ${v}`);
}
console.log(lines.join("\n"));
