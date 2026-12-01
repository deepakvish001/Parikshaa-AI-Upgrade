const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const t = parseInt(data[0], 10);
const res = [];
for (let i = 0; i < t; i++) {
  const k = parseInt(data[1 + 2 * i], 10), s = data[2 + 2 * i];
  // TODO: write s in a snake over k rows (down, then up, then down ...), then read the rows
  // from top to bottom and push what you read.
  res.push("");
}
process.stdout.write(res.join("\n") + "\n");
