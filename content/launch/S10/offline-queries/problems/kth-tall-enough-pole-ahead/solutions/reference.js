const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// question j: start at pole starts[j], height at least needs[j], take the ks[j]-th one.
function findPoles(height, starts, needs, ks) {
  const n = height.length;
  const tree = new Int32Array(n + 1);
  const tall = [...height.keys()].sort((a, b) => height[b] - height[a]);
  const order = [...starts.keys()].sort((a, b) => needs[b] - needs[a]);
  let top = 1;
  while (top * 2 <= n) top *= 2;
  const answer = new Array(starts.length).fill(-1);
  let active = 0;
  for (const j of order) {
    while (active < n && height[tall[active]] >= needs[j]) {
      for (let i = tall[active] + 1; i <= n; i += i & -i) tree[i] += 1;
      active++;
    }
    let rank = ks[j];
    for (let i = starts[j] - 1; i > 0; i -= i & -i) rank += tree[i];
    if (rank > active) continue;
    let pos = 0;
    for (let step = top; step > 0; step >>= 1) {
      if (pos + step <= n && tree[pos + step] < rank) {
        pos += step;
        rank -= tree[pos];
      }
    }
    answer[j] = pos + 1;
  }
  return answer;
}

const [n, q] = data;
const rest = data.slice(2 + n);
const starts = [];
const needs = [];
const ks = [];
for (let i = 0; i < q; i++) {
  starts.push(rest[3 * i]);
  needs.push(rest[3 * i + 1]);
  ks.push(rest[3 * i + 2]);
}
console.log(findPoles(data.slice(2, 2 + n), starts, needs, ks).join("\n"));
