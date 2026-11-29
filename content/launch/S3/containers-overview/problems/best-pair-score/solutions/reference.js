// Higher score wins; on equal scores the smaller name wins. Names are lowercase, so < is dictionary order.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
let bestName = data[1];
let bestScore = Number(data[2]);
for (let i = 1; i < n; i++) {
  const name = data[1 + 2 * i];
  const score = Number(data[2 + 2 * i]);
  if (score > bestScore || (score === bestScore && name < bestName)) {
    bestName = name;
    bestScore = score;
  }
}
process.stdout.write(bestName + " " + bestScore + "\n");
