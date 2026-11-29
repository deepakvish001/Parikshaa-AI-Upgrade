const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// For each column, walk down its rows and keep the box row of the tallest; strict > keeps the first.
function tallestRows(g, n, m) {
  const ans = [];
  for (let c = 0; c < m; c++) {
    let best = 0;
    for (let r = 1; r < n; r++) {
      if (g[r][c] > g[best][c]) best = r;
    }
    ans.push(best + 1);
  }
  return ans;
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
  process.stdout.write(tallestRows(g, n, m).join(" ") + "\n");
}

main();
