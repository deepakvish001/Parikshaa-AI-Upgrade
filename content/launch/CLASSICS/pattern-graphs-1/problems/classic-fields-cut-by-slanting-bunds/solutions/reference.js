const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countPieces(grid) {
  const n = grid.length;
  const parent = new Int32Array(4 * n * n);
  for (let i = 0; i < parent.length; i++) parent[i] = i;
  let pieces = 4 * n * n;
  const root = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const join = (a, b) => {
    a = root(a);
    b = root(b);
    if (a !== b) {
      parent[a] = b;
      pieces--;
    }
  };
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const base = 4 * (r * n + c);
      const top = base, right = base + 1, bottom = base + 2, left = base + 3;
      const mark = grid[r][c];
      if (mark !== "\\") {
        join(top, left);
        join(right, bottom);
      }
      if (mark !== "/") {
        join(top, right);
        join(bottom, left);
      }
      if (c + 1 < n) join(right, base + 4 + 3);
      if (r + 1 < n) join(bottom, base + 4 * n);
    }
  }
  return pieces;
}

const n = Number(data[0]);
console.log(countPieces(data.slice(1, 1 + n)));
