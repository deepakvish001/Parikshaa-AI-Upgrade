const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Returns [smallest difference, number of splits that reach it].
function splitTeams(r) {
  const n = r.length;
  const half = n / 2;
  const suffixSum = new Array(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + r[i];
  let bestDiff = -1;
  let bestWays = 0;

  function record(diff) {
    if (bestDiff < 0 || diff < bestDiff) {
      bestDiff = diff;
      bestWays = 1;
    } else if (diff === bestDiff) {
      bestWays++;
    }
  }

  // Players 0..i-1 are placed. sizeA/sumA and sizeB/sumB describe the two teams so far.
  function go(i, sizeA, sumA, sizeB, sumB) {
    // Pruning: a full team takes nobody else, so every player left goes to the other team.
    if (sizeA === half) {
      record(Math.abs(sumA - (sumB + suffixSum[i])));
      return;
    }
    if (sizeB === half) {
      record(Math.abs(sumA + suffixSum[i] - sumB));
      return;
    }
    go(i + 1, sizeA + 1, sumA + r[i], sizeB, sumB); // player i joins team A
    go(i + 1, sizeA, sumA, sizeB + 1, sumB + r[i]); // player i joins team B
  }

  // The first player (index 0) is always in team A, so each split is counted once, not twice.
  go(1, 1, r[0], 0, 0);
  return [bestDiff, bestWays];
}

const n = Number(data[0]);
const r = [];
for (let i = 0; i < n; i++) r.push(Number(data[1 + i]));
const [diff, ways] = splitTeams(r);
process.stdout.write(diff + " " + ways + "\n");
