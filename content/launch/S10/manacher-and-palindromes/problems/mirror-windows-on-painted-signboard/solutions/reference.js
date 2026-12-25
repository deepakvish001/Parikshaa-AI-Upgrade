const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the number of windows whose rows all read the same both ways.
function mirrorWindows(board) {
  const h = board.length, w = board[0].length;
  const size = 2 * w + 1;
  const radii = [];
  for (let i = 0; i < h; i++) {
    const t = "#" + board[i].split("").join("#") + "#";
    const d = new Int32Array(size);
    let center = 0, right = 0;
    for (let c = 0; c < size; c++) {
      let r = c < right ? Math.min(right - c, d[2 * center - c]) : 0;
      while (c - r - 1 >= 0 && c + r + 1 < size && t[c - r - 1] === t[c + r + 1]) r++;
      d[c] = r;
      if (c + r > right) { center = c; right = c + r; }
    }
    radii.push(d);
  }
  let total = 0;
  const values = new Int32Array(h);
  const many = new Int32Array(h);
  for (let c = 1; c < size - 1; c++) {
    let top = 0, ending = 0;
    for (let i = 0; i < h; i++) {
      const value = (radii[i][c] + 1) >> 1;
      let rows = 1;
      while (top > 0 && values[top - 1] >= value) {
        top--;
        ending -= values[top] * many[top];
        rows += many[top];
      }
      values[top] = value;
      many[top] = rows;
      top++;
      ending += value * rows;
      total += ending;
    }
  }
  return total;
}

console.log(String(mirrorWindows(data.slice(2))));
