const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Divisible by 4, except centuries, except multiples of 400.
function isLeap(y) {
  const by4 = y % 4 === 0;
  const by100 = y % 100 === 0;
  const by400 = y % 400 === 0;
  return (by4 && !by100) || by400;
}

const t = Number(data[0]);
const out = [];
for (let k = 1; k <= t; k++) {
  out.push(isLeap(Number(data[k])) ? "YES" : "NO");
}
process.stdout.write(out.join("\n") + "\n");
