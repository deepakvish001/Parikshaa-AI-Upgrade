const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return r rows of c numbers (-1 where fillings differ), or [] if there is no filling.
function fixedCells(r, c, rowNeed, colNeed, cap) {
  const n = r + c + 2, s = 0, t = n - 1;
  const res = Array.from({ length: n }, () => new Array(n).fill(0));
  let rows = 0, cols = 0;
  for (let i = 0; i < r; i++) {
    res[s][1 + i] = rowNeed[i];
    rows += rowNeed[i];
    for (let j = 0; j < c; j++) res[1 + i][1 + r + j] = cap[i][j];
  }
  for (let j = 0; j < c; j++) {
    res[1 + r + j][t] = colNeed[j];
    cols += colNeed[j];
  }
  if (rows !== cols) return [];
  let total = 0, level, at;
  const push = (u, limit) => {
    if (u === t) return limit;
    for (; at[u] < n; at[u]++) {
      const v = at[u];
      if (res[u][v] > 0 && level[v] === level[u] + 1) {
        const got = push(v, Math.min(limit, res[u][v]));
        if (got) {
          res[u][v] -= got;
          res[v][u] += got;
          return got;
        }
      }
    }
    return 0;
  };
  while (true) {
    level = new Array(n).fill(-1);
    level[s] = 0;
    const q = [s];
    for (let h = 0; h < q.length; h++)
      for (let v = 0; v < n; v++)
        if (res[q[h]][v] > 0 && level[v] < 0) {
          level[v] = level[q[h]] + 1;
          q.push(v);
        }
    if (level[t] < 0) break;
    at = new Array(n).fill(0);
    let got;
    while ((got = push(s, 1e9)) > 0) total += got;
  }
  if (total !== rows) return [];
  const loops = (start, goal) => {
    const seen = new Uint8Array(n);
    const stack = [start];
    seen[start] = 1;
    while (stack.length) {
      const u = stack.pop();
      for (let v = 1; v < n - 1; v++) {
        if (seen[v] || res[u][v] <= 0 || (u === start && v === goal)) continue;
        if (v === goal) return true;
        seen[v] = 1;
        stack.push(v);
      }
    }
    return false;
  };
  return cap.map((line, i) =>
    line.map((limit, j) => {
      const row = 1 + i, col = 1 + r + j, x = res[col][row];
      return (x < limit && loops(col, row)) || (x > 0 && loops(row, col)) ? -1 : x;
    })
  );
}

const [r, c] = data;
const rn = data.slice(2, 2 + r);
const cn = data.slice(2 + r, 2 + r + c);
const cap = [];
for (let i = 0; i < r; i++) cap.push(data.slice(2 + r + c + i * c, 2 + r + c + (i + 1) * c));
const answer = fixedCells(r, c, rn, cn, cap);
console.log(answer.length ? answer.map((row) => row.join(" ")).join("\n") : "NO");
