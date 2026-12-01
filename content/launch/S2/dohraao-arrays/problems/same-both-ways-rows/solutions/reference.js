const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// A row reads the same both ways when every box j matches its mirror box m - 1 - j.
function countSameRows(g, n, m) {
  let count = 0;
  for (let r = 0; r < n; r++) {
    let same = true;
    for (let j = 0; j < Math.floor(m / 2); j++) {
      if (g[r][j] !== g[r][m - 1 - j]) {
        same = false;
        break;
      }
    }
    if (same) count++;
  }
  return count;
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
  process.stdout.write(String(countSameRows(g, n, m)) + "\n");
}

main();
