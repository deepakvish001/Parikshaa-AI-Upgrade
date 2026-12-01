const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function ackermann(m, n) {
  // Rule 1, the base case: A(0, n) = n + 1.
  if (m === 0) return n + 1;
  // Rule 2: A(m, 0) = A(m - 1, 1). The first number gets smaller.
  if (n === 0) return ackermann(m - 1, 1);
  // Rule 3: A(m, n) = A(m - 1, A(m, n - 1)). First the inner call (same m, smaller n),
  // then the outer call (smaller m, with a possibly much bigger second number).
  const inner = ackermann(m, n - 1);
  return ackermann(m - 1, inner);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const m = Number(data[1 + 2 * q]), n = Number(data[2 + 2 * q]);
  out.push(String(ackermann(m, n)));
}
process.stdout.write(out.join("\n") + "\n");
