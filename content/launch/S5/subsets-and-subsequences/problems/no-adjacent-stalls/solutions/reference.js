const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

const n = Number(data[0]);
const s = Number(data[1]);
const a = [];
for (let i = 0; i < n; i++) a.push(Number(data[2 + i]));
// suffixSum[i] = a[i] + ... + a[n - 1]; two extra zeros because a pick at n - 1 jumps to n + 1.
const suffixSum = new Array(n + 2).fill(0);
for (let i = n - 1; i >= 0; i--) suffixSum[i] = suffixSum[i + 1] + a[i];

// Stalls 0..i-1 are decided; need = how much footfall is still missing to reach S.
function countWays(i, need) {
  // Pruning: even taking every stall from i on (neighbours too) cannot reach S.
  if (need > suffixSum[i]) return 0;
  // Base case: no stall is left.
  if (i >= n) return need <= 0 ? 1 : 0;
  // Skip stall i, or pick it and jump over its neighbour.
  return countWays(i + 1, need) + countWays(i + 2, need - a[i]);
}

process.stdout.write(String(countWays(0, s)) + "\n");
