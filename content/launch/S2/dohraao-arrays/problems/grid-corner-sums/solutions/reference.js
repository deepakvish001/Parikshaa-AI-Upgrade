const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Add up the corner cells of the grid g, each corner cell once.
function cornerSum(g) {
  const n = g.length;
  const m = g[0].length;
  const rows = n === 1 ? [0] : [0, n - 1];
  const cols = m === 1 ? [0] : [0, m - 1];
  let total = 0;
  for (const r of rows) {
    for (const c of cols) {
      total += g[r][c];
    }
  }
  return total;
}

function main() {
  let pos = 0;
  const t = Number(data[pos++]);
  const out = [];
  for (let tc = 0; tc < t; tc++) {
    const n = Number(data[pos++]);
    const m = Number(data[pos++]);
    const g = [];
    for (let r = 0; r < n; r++) {
      const row = [];
      for (let c = 0; c < m; c++) row.push(Number(data[pos++]));
      g.push(row);
    }
    out.push(String(cornerSum(g)));
  }
  process.stdout.write(out.join("\n") + "\n");
}

main();
