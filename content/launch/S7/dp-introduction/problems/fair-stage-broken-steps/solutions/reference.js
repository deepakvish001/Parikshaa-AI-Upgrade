const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function stageWays(n, broken) {
  const bad = new Set(broken);
  const ways = new Array(n + 1).fill(0);
  ways[0] = 1;
  for (let step = 1; step <= n; step++) {
    if (bad.has(step)) continue;
    for (let back = 1; back <= 3 && back <= step; back++) ways[step] += ways[step - back];
    ways[step] %= 1000000007;
  }
  return ways[n];
}

console.log(stageWays(data[0], data.slice(2)));
