const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// Big boxes first: as many boxes of 12 as fit, then one box of 6 if 6 are left,
// then the last 0 to 5 sweets go into single boxes. n can be 10^18, past the exact
// range of a JS number, so every count is a BigInt.
function packOrders(orders) {
  const result = [];
  for (let i = 0; i < orders.length; i++) {
    const n = orders[i];
    const dozen = n / 12n;
    const rest = n % 12n;
    const half = rest / 6n;
    const single = rest % 6n;
    result.push({ dozen, half, single, boxes: dozen + half + single });
  }
  return result;
}

const t = Number(data[0]);
const orders = new Array(t);
for (let i = 0; i < t; i++) orders[i] = BigInt(data[1 + i]);
const lines = packOrders(orders).map((p) => `${p.dozen} ${p.half} ${p.single} ${p.boxes}`);
process.stdout.write(lines.join("\n") + "\n");
