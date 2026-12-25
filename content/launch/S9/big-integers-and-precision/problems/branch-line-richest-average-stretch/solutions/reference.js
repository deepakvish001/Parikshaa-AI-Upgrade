const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// parent[i] (Number) and gain[i] (BigInt) for stations 1..n, index 0 unused. Return n lengths.
function bestStretch(parent, gain) {
  const n = gain.length - 1;
  const head = new Int32Array(n + 1);
  const nextKid = new Int32Array(n + 1);
  for (let v = 2; v <= n; v++) {
    nextKid[v] = head[parent[v]];
    head[parent[v]] = v;
  }
  const depth = new Array(n + 1).fill(0n);
  const total = new Array(n + 1).fill(0n);
  const hull = new Int32Array(n + 2);
  const undo = new Array(n + 1);
  const answer = new Array(n);
  const todo = [1];
  let size = 1;
  while (todo.length) {
    const v = todo.pop();
    if (v < 0) {
      const [place, old, before] = undo[-v];
      hull[place] = old;
      size = before;
      continue;
    }
    const up = parent[v];
    depth[v] = depth[up] + 1n;
    total[v] = total[up] + gain[v];
    let low = 0;
    let high = size - 1;
    while (low < high) {
      const mid = (low + high + 1) >> 1;
      const a = hull[mid - 1];
      const b = hull[mid];
      if ((total[b] - total[a]) * (depth[v] - depth[b]) < (total[v] - total[b]) * (depth[b] - depth[a])) low = mid;
      else high = mid - 1;
    }
    answer[v - 1] = Number(depth[v] - depth[hull[low]]);
    undo[v] = [low + 1, hull[low + 1], size];
    hull[low + 1] = v;
    size = low + 2;
    todo.push(-v);
    for (let k = head[v]; k; k = nextKid[k]) todo.push(k);
  }
  return answer;
}

const n = Number(data[0]);
const gain = [0n, ...data.slice(1, n + 1).map((x) => BigInt(x))];
const parent = [0, 0, ...data.slice(n + 1, 2 * n).map(Number)];
console.log(bestStretch(parent, gain).join(" "));
