const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
let pos = 0;
const n = data[pos++], q = data[pos++];
const rating = [0];   // rating[1..n]
for (let i = 1; i <= n; i++) rating.push(data[pos++]);
// TODO: prepare what you need from rating here
const out = [];
for (let k = 0; k < q; k++) {
  const t = data[pos++];
  out.push(0);   // TODO: the first contest after which the rating never drops below t, or -1
}
process.stdout.write(out.join("\n") + "\n");
