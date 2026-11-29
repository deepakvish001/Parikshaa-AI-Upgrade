const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Push n, n - k, n - 2k, ... into line while the value is above 0, using recursion.
function countDown(n, k, line) {
  // TODO: your code here
  return;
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
