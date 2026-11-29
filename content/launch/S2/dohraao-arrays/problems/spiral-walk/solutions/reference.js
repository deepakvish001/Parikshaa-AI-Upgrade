const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Four bounds close in after each side. The last two sides of a ring run only if a row or a column is left.
function spiralOrder(g, n, m) {
  const order = [];
  let top = 0, bottom = n - 1, left = 0, right = m - 1;
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c++) order.push(g[top][c]);
    top++;
    for (let r = top; r <= bottom; r++) order.push(g[r][right]);
    right--;
    if (top <= bottom) {
      for (let c = right; c >= left; c--) order.push(g[bottom][c]);
      bottom--;
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r--) order.push(g[r][left]);
      left++;
    }
  }
  return order;
}

function main() {
  let pos = 0;
  const n = Number(data[pos++]);
  const m = Number(data[pos++]);
  const g = [];
  for (let r = 0; r < n; r++) {
    const row = new Array(m);
    for (let c = 0; c < m; c++) row[c] = Number(data[pos++]);
    g.push(row);
  }
  process.stdout.write(spiralOrder(g, n, m).join(" ") + "\n");
}

main();
