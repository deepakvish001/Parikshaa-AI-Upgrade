const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function leastNoise(n, k, patrol) {
  const value = [0, ...patrol];
  const count = new Array(n + 1).fill(0), total = new Array(n + 1).fill(0);
  let best = new Array(n + 1).fill(Infinity), fresh;
  best[0] = 0;
  let left = 1, right = 0, noise = 0;
  const push = (at, front) => {
    const v = value[at];
    noise += front ? total[v] - count[v] * at : count[v] * at - total[v];
    count[v]++;
    total[v] += at;
  };
  const pop = (at, front) => {
    const v = value[at];
    count[v]--;
    total[v] -= at;
    noise -= front ? total[v] - count[v] * at : count[v] * at - total[v];
  };
  const solve = (low, high, fromCut, toCut) => {
    if (low > high) return;
    const end = (low + high) >> 1, top = Math.min(end - 1, toCut), start = fromCut + 1;
    while (left > start) push(--left, true);
    while (right < end) push(++right, false);
    while (left < start) pop(left++, true);
    while (right > end) pop(right--, false);
    let found = Infinity, where = fromCut;
    for (let cut = fromCut; ; cut++) {
      if (best[cut] + noise < found) {
        found = best[cut] + noise;
        where = cut;
      }
      if (cut === top) break;
      pop(left++, true);
    }
    fresh[end] = found;
    solve(low, end - 1, fromCut, where);
    solve(end + 1, high, where, toCut);
  };
  for (let layer = 1; layer <= k; layer++) {
    fresh = new Array(n + 1).fill(Infinity);
    solve(layer, n, layer - 1, n - 1);
    best = fresh;
  }
  return best[n];
}

console.log(String(leastNoise(data[0], data[1], data.slice(2))));
