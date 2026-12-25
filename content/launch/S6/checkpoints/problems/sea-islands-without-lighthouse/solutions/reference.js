const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// grid is an array of strings of '.', '#', 'L'. Return [count, biggest].
function darkIslands(grid) {
  const r = grid.length;
  const c = grid[0].length;
  const seen = new Uint8Array(r * c);
  const st = [];
  let count = 0;
  let biggest = 0;
  for (let s = 0; s < r * c; s++) {
    if (grid[Math.floor(s / c)][s % c] === "." || seen[s]) continue;
    seen[s] = 1;
    st.push(s);
    let size = 0;
    let lit = false;
    while (st.length) {
      const x = st.pop();
      const i = Math.floor(x / c);
      const j = x % c;
      size++;
      if (grid[i][j] === "L") lit = true;
      for (const [a, b] of [[i - 1, j], [i + 1, j], [i, j - 1], [i, j + 1]]) {
        if (a >= 0 && a < r && b >= 0 && b < c && grid[a][b] !== "." && !seen[a * c + b]) {
          seen[a * c + b] = 1;
          st.push(a * c + b);
        }
      }
    }
    if (!lit) {
      count++;
      biggest = Math.max(biggest, size);
    }
  }
  return [count, biggest];
}

const r = Number(data[0]);
console.log(darkIslands(data.slice(2, 2 + r)).join(" "));
