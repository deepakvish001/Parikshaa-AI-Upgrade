const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// checks holds [i, j, size], 1-based starts. Return a pair [x, y] for every check.
function compareWindows(colours, checks) {
  const M = 2147483647;
  const weight = new Int32Array(100001).map(() => Math.floor(Math.random() * (M - 1)));
  const n = colours.length;
  const ones = [0], squares = [0], mark = [0];
  for (let p = 0; p < n; p++) {
    const v = colours[p];
    ones.push(ones[p] + v);
    squares.push(squares[p] + v * v);
    mark.push((mark[p] + weight[v]) % M);
  }
  return checks.map(([i, j, size]) => {
    const a = i - 1, b = j - 1;
    const d1 = ones[a + size] - ones[a] - ones[b + size] + ones[b];
    const d2 = squares[a + size] - squares[a] - (squares[b + size] - squares[b]);
    const h = (((mark[a + size] - mark[a] - mark[b + size] + mark[b]) % M) + M) % M;
    if (d1 === 0) return d2 === 0 && h === 0 ? [0, 0] : [-1, -1];
    if (d2 % d1 !== 0) return [-1, -1];
    const total = d2 / d1;
    if ((total + d1) % 2 !== 0) return [-1, -1];
    const x = (total + d1) / 2, y = total - x;
    if (x < 1 || x > 100000 || y < 1 || y > 100000) return [-1, -1];
    return h === (weight[x] - weight[y] + M) % M ? [x, y] : [-1, -1];
  });
}

const n = data[0], q = data[1];
const checks = [];
for (let t = 0; t < q; t++) checks.push(data.slice(2 + n + 3 * t, 5 + n + 3 * t));
console.log(compareWindows(data.slice(2, 2 + n), checks).map((p) => p.join(" ")).join("\n"));
