const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// gold[i], silver[i], copper[i] are the grams of day i. Return the number of good stretches.
function goodStretches(n, gold, silver, copper) {
  const px = [0], py = [0];
  for (let i = 0; i < n; i++) {
    px.push(px[i] + gold[i] - silver[i]);
    py.push(py[i] + silver[i] - copper[i]);
  }
  const ys = Float64Array.from(py).sort();
  const rank = py.map((y) => {
    let low = 0, high = ys.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (ys[mid] < y) low = mid + 1;
      else high = mid;
    }
    return low + 1;
  });
  const tree = new Int32Array(n + 2);
  const add = (i, by) => {
    for (; i < tree.length; i += i & -i) tree[i] += by;
  };
  let total = 0;
  const solve = (low, high) => {
    if (high - low < 2) return;
    const mid = (low + high) >> 1;
    solve(low, mid);
    solve(mid, high);
    const left = [], right = [];
    for (let i = low; i < high; i++) (i < mid ? left : right).push(i);
    left.sort((a, b) => px[a] - px[b]);
    right.sort((a, b) => px[a] - px[b]);
    let at = 0;
    for (const j of right) {
      while (at < left.length && px[left[at]] <= px[j]) add(rank[left[at++]], 1);
      for (let i = rank[j]; i > 0; i -= i & -i) total += tree[i];
    }
    while (at > 0) add(rank[left[--at]], -1);
  };
  solve(0, n + 1);
  return total;
}

const n = data[0];
const gold = [], silver = [], copper = [];
for (let i = 0; i < n; i++) {
  gold.push(data[1 + 3 * i]);
  silver.push(data[2 + 3 * i]);
  copper.push(data[3 + 3 * i]);
}
console.log(goodStretches(n, gold, silver, copper));
