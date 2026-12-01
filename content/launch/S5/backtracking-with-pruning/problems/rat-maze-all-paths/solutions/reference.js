const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The four moves in dictionary order of their letters: D < L < R < U.
const MOVES = [[1, 0, "D"], [0, -1, "L"], [0, 1, "R"], [-1, 0, "U"]];

const n = Number(data[0]);
const grid = data.slice(1, 1 + n);
const visited = Array.from({ length: n }, () => new Array(n).fill(false));

// The rat stands on (r, c); path holds the letters of the moves so far and every cell
// on the way is marked in visited. Add every way to reach the corner (n - 1, n - 1) to out.
function findPaths(r, c, path, out) {
  if (r === n - 1 && c === n - 1) {
    out.push(path.join(""));
    return;
  }
  for (const [dr, dc, letter] of MOVES) {
    const nr = r + dr, nc = c + dc;
    if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] === "1" && !visited[nr][nc]) {
      visited[nr][nc] = true;
      path.push(letter);
      findPaths(nr, nc, path, out);
      path.pop();
      visited[nr][nc] = false;
    }
  }
}

const out = [];
if (grid[0][0] === "1") {
  visited[0][0] = true;
  findPaths(0, 0, [], out);
}
out.push(String(out.length));
process.stdout.write(out.join("\n") + "\n");
