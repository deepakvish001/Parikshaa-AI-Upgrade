const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the tiles as [row, column] pairs, rows and columns from 1.
function searchOrder(r, c, sr, sc) {
  const out = [[sr, sc]];
  const dr = [0, 1, 0, -1];
  const dc = [1, 0, -1, 0];
  let i = sr, j = sc, d = 0, len = 1;
  while (out.length < r * c) {
    const di = dr[d % 4], dj = dc[d % 4];
    if (di === 0) {
      if (i >= 1 && i <= r) {
        if (dj === 1) {
          for (let y = Math.max(j + 1, 1); y <= Math.min(j + len, c); y++) out.push([i, y]);
        } else {
          for (let y = Math.min(j - 1, c); y >= Math.max(j - len, 1); y--) out.push([i, y]);
        }
      }
    } else if (j >= 1 && j <= c) {
      if (di === 1) {
        for (let x = Math.max(i + 1, 1); x <= Math.min(i + len, r); x++) out.push([x, j]);
      } else {
        for (let x = Math.min(i - 1, r); x >= Math.max(i - len, 1); x--) out.push([x, j]);
      }
    }
    i += di * len;
    j += dj * len;
    d++;
    if (d % 2 === 0) len++;
  }
  return out;
}

const [r, c, sr, sc] = data;
console.log(searchOrder(r, c, sr, sc).map((t) => t.join(" ")).join("\n"));
