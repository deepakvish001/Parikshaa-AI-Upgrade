const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function listThalis(prices, i, cur, total, budget, lines) {
  // Base case: every dish is decided, so cur is one finished thali.
  if (i === prices.length) {
    lines.push([cur.length, ...cur].join(" "));
    return total <= budget ? 1 : 0;
  }
  // 1. Skip dish i first.
  const skip = listThalis(prices, i + 1, cur, total, budget, lines);
  // 2. Then take dish i, and pop it after the call (backtrack).
  cur.push(prices[i]);
  const take = listThalis(prices, i + 1, cur, total + prices[i], budget, lines);
  cur.pop();
  return skip + take;
}

const n = Number(data[0]);
const budget = Number(data[1]);
const prices = data.slice(2, 2 + n).map(Number);
const lines = [];
const count = listThalis(prices, 0, [], 0, budget, lines);
lines.push(String(count));
process.stdout.write(lines.join("\n") + "\n");
