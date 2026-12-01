// A finish time stays below 2^53, but the total reaches about 1.25 * 10^18: BigInt.
const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
let pos = 0;
const t = Number(data[pos++]);
const out = [];
for (let tc = 0; tc < t; tc++) {
  const n = Number(data[pos++]);
  const p = new Array(n);
  for (let k = 0; k < n; k++) p[k] = Number(data[pos++]);
  const order = Array.from({ length: n }, (_, k) => k);
  order.sort((x, y) => (p[x] !== p[y] ? p[x] - p[y] : x - y));
  let fin = 0;
  let total = 0n;
  for (const i of order) {
    fin += p[i];
    total += BigInt(fin);
  }
  out.push(total.toString());
  out.push(order.map((i) => i + 1).join(" "));
}
process.stdout.write(out.join("\n") + "\n");
