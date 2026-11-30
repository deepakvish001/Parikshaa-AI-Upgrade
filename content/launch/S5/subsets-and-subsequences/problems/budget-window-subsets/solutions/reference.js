const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Totals stay at most 2 * 10^10, far below 2^53, so a Number is exact.
function countWindow(prices, i, total, low, high) {
  // Base case: every lot is decided; total is the cost of this one pick.
  if (i === prices.length) return low <= total && total <= high ? 1 : 0;
  const skip = countWindow(prices, i + 1, total, low, high);
  const take = countWindow(prices, i + 1, total + prices[i], low, high);
  return skip + take;
}

const t = Number(data[0]);
let pos = 1;
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[pos]);
  const low = Number(data[pos + 1]);
  const high = Number(data[pos + 2]);
  pos += 3;
  const prices = data.slice(pos, pos + n).map(Number);
  pos += n;
  let ways = countWindow(prices, 0, 0, low, high);
  // The empty pick has total 0 and was counted when low == 0; it is not allowed.
  if (low === 0) ways -= 1;
  out.push(String(ways));
}
process.stdout.write(out.join("\n") + "\n");
