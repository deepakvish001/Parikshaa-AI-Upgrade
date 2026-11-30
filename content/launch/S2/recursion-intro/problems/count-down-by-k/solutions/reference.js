const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

function countDown(n, k, line) {
  // Base case: the tank is empty (0 or less is left), so nothing more is noted.
  if (n <= 0) return;
  // Note this reading on the way down, then trust countDown(n - k) for the rest.
  line.push(n);
  countDown(n - k, k, line);
}

const t = Number(data[0]);
const out = [];
for (let q = 0; q < t; q++) {
  const n = Number(data[1 + 2 * q]), k = Number(data[2 + 2 * q]);
  const line = [];
  countDown(n, k, line);
  out.push(line.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
