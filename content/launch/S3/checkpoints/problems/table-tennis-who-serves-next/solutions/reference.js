const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return "A" or "B": who serves the next point at the score a : b.
function serverNext(k, m, a, b) {
  const points = a + b;
  const moves = a >= m && b >= m ? (2 * m) / k + points - 2 * m : Math.floor(points / k);
  return moves % 2 === 0 ? "A" : "B";
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(serverNext(data[1 + 4 * i], data[2 + 4 * i], data[3 + 4 * i], data[4 + 4 * i]));
}
console.log(out.join("\n"));
