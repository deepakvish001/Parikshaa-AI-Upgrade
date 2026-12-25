const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i], b[i]: minutes of the two members for lot i+1. Return [p, q] for every arrival.
function splitTimes(a, b) {
  const n = a.length;
  const order = a.map((_, i) => i).sort((x, y) => a[x] * b[y] - a[y] * b[x]);
  const rank = new Int32Array(n);
  for (let k = 0; k < n; k++) rank[order[k]] = k + 1;
  const treeA = new Float64Array(n + 1);
  const treeB = new Float64Array(n + 1);
  let top = 1;
  while (top * 2 <= n) top *= 2;
  let totalB = 0;
  const answer = [];
  for (let i = 0; i < n; i++) {
    for (let k = rank[i]; k <= n; k += k & -k) {
      treeA[k] += a[i];
      treeB[k] += b[i];
    }
    totalB += b[i];
    let pos = 0;
    let first = 0;
    let second = 0;
    for (let step = top; step > 0; step >>= 1) {
      if (pos + step <= n && first + second + treeA[pos + step] + treeB[pos + step] < totalB) {
        pos += step;
        first += treeA[pos];
        second += treeB[pos];
      }
    }
    const j = order[pos];
    const p = first * b[j] + a[j] * (totalB - second);
    const q = a[j] + b[j];
    let x = p;
    let y = q;
    while (y !== 0) [x, y] = [y, x % y];
    answer.push([p / x, q / x]);
  }
  return answer;
}

const n = data[0];
console.log(splitTimes(data.slice(1, n + 1), data.slice(n + 1)).map((t) => t.join(" ")).join("\n"));
