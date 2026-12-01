const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Everyone pays the same base share; the leftover rupees go one each to the first r friends.
function splitBill(T, n) {
  const base = Math.floor(T / n);
  const r = T % n;
  if (r > 0) return [`${r} friends pay ${base + 1}`, `${n - r} friends pay ${base}`];
  return [`${n} friends pay ${base}`];
}

const T = Number(data[0]), n = Number(data[1]);
process.stdout.write(splitBill(T, n).join("\n") + "\n");
