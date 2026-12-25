const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function join(p, r) {
  return [Math.min(p[0] + r[0], p[1] + r[2]), Math.min(p[0] + r[1], p[1] + r[3]),
          Math.min(p[2] + r[0], p[3] + r[2]), Math.min(p[2] + r[1], p[3] + r[3])];
}

function leaf(letters, counter, van) {
  return [letters, letters, counter + Math.min(letters, van), counter];
}

// changes holds [i, x, y, z] with i from 1. Return the answer after each change.
function sortedLetters(a, c, w, changes) {
  const n = a.length;
  let size = 1;
  while (size < n) size *= 2;
  const node = new Array(2 * size).fill([0, Infinity, Infinity, 0]);
  for (let k = 0; k < n; k++) node[size + k] = leaf(a[k], c[k], w[k]);
  for (let k = size - 1; k > 0; k--) node[k] = join(node[2 * k], node[2 * k + 1]);
  const answer = [];
  for (const [i, x, y, z] of changes) {
    let k = size + i - 1;
    node[k] = leaf(x, y, z);
    for (k >>= 1; k > 0; k >>= 1) node[k] = join(node[2 * k], node[2 * k + 1]);
    answer.push(Math.min(node[1][0], node[1][3]));
  }
  return answer;
}

const [n, q] = data;
const a = data.slice(2, 2 + n);
const c = data.slice(2 + n, 2 + 2 * n);
const w = data.slice(2 + 2 * n, 2 + 3 * n);
const changes = [];
for (let k = 0; k < q; k++) changes.push(data.slice(2 + 3 * n + 4 * k, 6 + 3 * n + 4 * k));
console.log(sortedLetters(a, c, w, changes).join("\n"));
