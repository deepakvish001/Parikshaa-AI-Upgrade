const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Side-by-side pairs in one row: seats j and j + 1 both taken.
function rowPairs(row) {
  let pairs = 0;
  for (let j = 0; j + 1 < row.length; j++) if (row[j] === "S" && row[j + 1] === "S") pairs++;
  return pairs;
}

function main() {
  const r = Number(data[0]);
  let total = 0, bestRow = 1, bestPairs = -1;
  for (let i = 0; i < r; i++) {
    const p = rowPairs(data[2 + i]);
    total += p;
    if (p > bestPairs) { // strict >, so the first row wins a tie
      bestPairs = p;
      bestRow = i + 1;
    }
  }
  process.stdout.write(total + " " + bestRow + "\n");
}

main();
