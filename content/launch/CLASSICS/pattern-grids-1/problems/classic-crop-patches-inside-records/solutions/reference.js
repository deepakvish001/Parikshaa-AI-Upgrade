const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// record and crop are arrays of strings of "0" and "1". Return the number of clean patches.
function countInside(record, crop) {
  const rows = crop.length;
  const cols = crop[0].length;
  const seen = new Uint8Array(rows * cols);
  const todo = new Int32Array(rows * cols);
  const dr = [-1, 1, 0, 0];
  const dc = [0, 0, -1, 1];
  let total = 0;
  for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
      if (crop[i][j] !== "1" || seen[i * cols + j]) continue;
      seen[i * cols + j] = 1;
      let top = 0;
      let clean = 1;
      todo[top++] = i * cols + j;
      while (top > 0) {
        const cell = todo[--top];
        const r = Math.floor(cell / cols);
        const c = cell % cols;
        if (record[r][c] === "0") clean = 0;
        for (let d = 0; d < 4; d++) {
          const nr = r + dr[d];
          const nc = c + dc[d];
          if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && crop[nr][nc] === "1" && !seen[nr * cols + nc]) {
            seen[nr * cols + nc] = 1;
            todo[top++] = nr * cols + nc;
          }
        }
      }
      total += clean;
    }
  }
  return total;
}

const rows = Number(data[0]);
console.log(countInside(data.slice(2, 2 + rows), data.slice(2 + rows, 2 + 2 * rows)));
