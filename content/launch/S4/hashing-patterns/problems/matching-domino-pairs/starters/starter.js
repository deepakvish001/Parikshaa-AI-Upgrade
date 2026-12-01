const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const n = data[0];
let pairs = 0;
for (let i = 0; i < n; i++) {
  const a = data[1 + 2 * i], b = data[2 + 2 * i];
  // TODO: count the earlier tiles that match tile i
}
process.stdout.write(pairs + "\n");
