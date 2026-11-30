const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function ways(n) {
  // Base case 1: the last shot went past the target, so this order is impossible.
  if (n < 0) return 0;
  // Base case 2: exactly 0 runs left. Stopping here is one finished order.
  if (n === 0) return 1;
  // Leap of faith: each call below already counts the orders for fewer runs.
  // The first ball is 1, 2 or 4; the rest of the innings is a smaller problem.
  return ways(n - 1) + ways(n - 2) + ways(n - 4);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  out.push(String(ways(Number(data[1 + q]))));
}
process.stdout.write(out.join("\n") + "\n");
