const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// parent[i], length[i] belong to the line above pole i (i = 2..n). Return one number per plan.
function longestReach(n, parent, length, a, b) {
  const zeros = () => new Array(n + 1).fill(0);
  const first = zeros(), second = zeros(), third = zeros(), firstChild = zeros(), secondChild = zeros();
  for (let v = n; v >= 2; v--) {
    const p = parent[v];
    const reach = first[v] + length[v];
    if (reach > first[p]) {
      third[p] = second[p]; second[p] = first[p]; secondChild[p] = firstChild[p];
      first[p] = reach; firstChild[p] = v;
    } else if (reach > second[p]) {
      third[p] = second[p]; second[p] = reach; secondChild[p] = v;
    } else if (reach > third[p]) {
      third[p] = reach;
    }
  }
  const LOG = 15;
  const depth = zeros(), above = zeros();
  const jump = [new Array(n + 1).fill(1)];
  const most = [zeros()];
  for (let v = 2; v <= n; v++) {
    const p = parent[v];
    depth[v] = depth[p] + 1;
    jump[0][v] = p;
    most[0][v] = firstChild[p] === v ? second[p] : first[p];
    above[v] = length[v] + Math.max(above[p], most[0][v]);
  }
  for (let k = 1; k < LOG; k++) {
    jump.push(jump[k - 1].map((mid) => jump[k - 1][mid]));
    most.push(most[k - 1].map((value, v) => Math.max(value, most[k - 1][jump[k - 1][v]])));
  }
  let best = 0;
  const climb = (x, steps) => {
    for (let k = 0; k < LOG; k++) {
      if ((steps >> k) & 1) {
        best = Math.max(best, most[k][x]);
        x = jump[k][x];
      }
    }
    return x;
  };
  return a.map((start, i) => {
    let x = start, y = b[i];
    if (depth[x] < depth[y]) [x, y] = [y, x];
    let u = climb(x, depth[x] - depth[y]), w = y;
    if (u !== w) {
      for (let k = LOG - 1; k >= 0; k--) {
        if (jump[k][u] !== jump[k][w]) {
          u = jump[k][u];
          w = jump[k][w];
        }
      }
      u = jump[0][u];
    }
    const top = u;
    best = above[top];
    const used = [];
    for (const end of [x, y]) {
      if (end === top) continue;
      best = Math.max(best, first[end]);
      used.push(climb(end, depth[end] - depth[top] - 1));
    }
    if (!used.includes(firstChild[top])) return Math.max(best, first[top]);
    if (!used.includes(secondChild[top])) return Math.max(best, second[top]);
    return Math.max(best, third[top]);
  });
}

const n = data[0];
const parent = [0, 0, ...data.slice(2, n + 1)];
const length = [0, 0, ...data.slice(n + 1, 2 * n)];
const rest = data.slice(2 * n);
const a = rest.filter((_, i) => i % 2 === 0);
const b = rest.filter((_, i) => i % 2 === 1);
console.log(longestReach(n, parent, length, a, b).join("\n"));
