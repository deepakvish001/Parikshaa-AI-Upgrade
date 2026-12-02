const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]), m = Number(data[pos++]);
  const a = new Array(n * m);
  for (let k = 0; k < n * m; k++) a[k] = Number(data[pos++]);
  // slash[i + j] and back[i - j + m - 1]: the totals of the 2 slanting lines. The largest total is
  // below 2 * 10^14, inside the exact range of a JavaScript number (2^53).
  const slash = new Array(n + m - 1).fill(0);
  const back = new Array(n + m - 1).fill(0);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      slash[i + j] += a[i * m + j];
      back[i - j + m - 1] += a[i * m + j];
    }
  let best = -1;
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const seen = slash[i + j] + back[i - j + m - 1] - a[i * m + j];
      if (seen > best) best = seen;
    }
  out.push(String(best));
}
process.stdout.write(out.join("\n") + "\n");
