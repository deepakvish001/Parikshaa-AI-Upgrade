const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
const t = Number(data[0]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[1 + 2 * tc]), k = Number(data[2 + 2 * tc]);
  if (k > n) {
    // MEX = k needs the k different numbers 0..k - 1, but there are only n players.
    out.push("-1");
    continue;
  }
  const arr = [];
  for (let v = 0; v < k; v++) arr.push(v);
  // Everybody else wears k + 1: not k, and not a gap below k.
  for (let i = k; i < n; i++) arr.push(k + 1);
  out.push(arr.join(" "));
}
process.stdout.write(out.join("\n") + "\n");
