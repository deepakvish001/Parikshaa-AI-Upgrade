const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return n strings, the picture from top to bottom.
function lampStairs(n, m) {
  const lines = [];
  let used = 0;
  for (let i = 1; i <= n; i++) {
    const cards = [];
    for (let j = 0; j < i; j++) cards.push((used++ % m) + 1);
    if (i % 2 === 0) cards.reverse();
    const side = ".".repeat(n - i);
    lines.push(side + cards.join(".") + side);
  }
  return lines;
}

console.log(lampStairs(data[0], data[1]).join("\n"));
