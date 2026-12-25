const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// board has 9 strings of length 9. Return true if no group repeats a digit.
function isClean(board) {
  const seen = new Set();
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const d = board[r][c];
      if (d === ".") continue;
      const keys = [`r${r}:${d}`, `c${c}:${d}`, `b${Math.floor(r / 3)},${Math.floor(c / 3)}:${d}`];
      if (keys.some((k) => seen.has(k))) return false;
      for (const k of keys) seen.add(k);
    }
  }
  return true;
}

const t = Number(data[0]);
const out = [];
for (let b = 0; b < t; b++) out.push(isClean(data.slice(1 + 9 * b, 10 + 9 * b)) ? "YES" : "NO");
console.log(out.join("\n"));
