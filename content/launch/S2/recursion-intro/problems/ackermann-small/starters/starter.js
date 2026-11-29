const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Return A(m, n) using the three rules:
//   A(0, n) = n + 1;  A(m, 0) = A(m - 1, 1);  A(m, n) = A(m - 1, A(m, n - 1)).
function ackermann(m, n) {
  // TODO: your code here
  return 0;
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const m = Number(data[1 + 2 * q]), n = Number(data[2 + 2 * q]);
  out.push(String(ackermann(m, n)));
}
process.stdout.write(out.join("\n") + "\n");
