const tokens = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const n = Number(tokens[pos++]), m = Number(tokens[pos++]), k = Number(tokens[pos++]);
// S can be up to 10^18, more than a Number holds exactly, so it is read as a BigInt. Every
// square total is at most 600 * 600 * 10^9 = 3.6 * 10^14, below 2^53, so the totals are Numbers.
const S = BigInt(tokens[pos++]);
const SN = S > 10n ** 15n ? Infinity : Number(S);
// P[i * w + j] = the rent of rows 1..i and columns 1..j; row 0 and column 0 stay 0.
const w = m + 1;
const P = new Float64Array((n + 1) * w);
for (let i = 1; i <= n; i++) {
  let run = 0;
  for (let j = 1; j <= m; j++) {
    run += Number(tokens[pos++]);
    P[i * w + j] = P[(i - 1) * w + j] + run;
  }
}
let count = 0;
for (let r = 1; r <= n - k + 1; r++) {
  for (let c = 1; c <= m - k + 1; c++) {
    const r2 = r + k - 1, c2 = c + k - 1;
    const total = P[r2 * w + c2] - P[(r - 1) * w + c2] - P[r2 * w + c - 1] + P[(r - 1) * w + c - 1];
    if (total <= SN) count++;
  }
}
process.stdout.write(count + "\n");
