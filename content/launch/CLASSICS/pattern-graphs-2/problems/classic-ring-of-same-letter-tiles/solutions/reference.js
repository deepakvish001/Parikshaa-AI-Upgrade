const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid holds rows of equal length. Return true if a ring exists.
function hasRing(grid) {
  const h = grid.length;
  const w = grid[0].length;
  const parent = new Int32Array(h * w);
  for (let i = 0; i < h * w; i++) parent[i] = i;
  const root = (x) => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < w; c++) {
      for (let side = 0; side < 2; side++) {
        const x = r + side;
        const y = c + 1 - side;
        if (x >= h || y >= w || grid[x][y] !== grid[r][c]) continue;
        const ra = root(r * w + c);
        const rb = root(x * w + y);
        if (ra === rb) return true;
        parent[ra] = rb;
      }
    }
  }
  return false;
}

const h = Number(data[0]);
console.log(hasRing(data.slice(2, 2 + h)) ? "YES" : "NO");
