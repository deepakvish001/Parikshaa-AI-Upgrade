const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Returns [row, seat] of the student with token k.
function findSeat(a, b, k) {
  const rest = (k - 1) % (a + b);
  const full = (k - 1 - rest) / (a + b);
  if (rest < a) return [2 * full + 1, rest + 1];
  return [2 * full + 2, b - (rest - a)];
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  out.push(findSeat(data[3 * i + 1], data[3 * i + 2], data[3 * i + 3]).join(" "));
}
console.log(out.join("\n"));
