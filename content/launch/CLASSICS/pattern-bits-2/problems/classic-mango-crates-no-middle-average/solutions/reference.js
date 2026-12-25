const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return 1..n, each once, in a fair order.
function arrange(n) {
  let row = [1];
  for (let size = 1; size < n; size *= 2) {
    const grown = [];
    for (const x of row) if (2 * x - 1 <= n) grown.push(2 * x - 1);
    for (const x of row) if (2 * x <= n) grown.push(2 * x);
    row = grown;
  }
  return row;
}

const lines = [];
for (let i = 1; i <= data[0]; i++) lines.push(arrange(data[i]).join(" "));
console.log(lines.join("\n"));
