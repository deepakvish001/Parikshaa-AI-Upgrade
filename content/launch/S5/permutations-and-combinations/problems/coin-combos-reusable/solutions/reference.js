const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function findCombos(coins, start, left, cur, lines) {
  // Base case: nothing is left to pay, so cur is one finished combination.
  if (left === 0) {
    lines.push(cur.join(" "));
    return 1;
  }
  let ways = 0;
  for (let i = start; i < coins.length; i++) {
    const c = coins[i];
    // coins is sorted, so every coin from here on is too big as well.
    if (c > left) break;
    cur.push(c);
    // The next call starts at i, not i + 1: the same coin may be used again.
    ways += findCombos(coins, i, left - c, cur, lines);
    cur.pop();
  }
  return ways;
}

const m = Number(data[0]);
const k = Number(data[1]);
const coins = data.slice(2, 2 + m).map(Number).sort((x, y) => x - y);
const lines = [];
const count = findCombos(coins, 0, k, [], lines);
lines.push(String(count));
process.stdout.write(lines.join("\n") + "\n");
