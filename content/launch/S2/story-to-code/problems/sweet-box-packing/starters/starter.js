const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// For every order: { dozen, half, single, boxes }, the boxes of 12, the boxes of 6,
// the single boxes, and all the boxes together. Orders are BigInt values (they can be 10^18).
function packOrders(orders) {
  const result = [];
  for (let i = 0; i < orders.length; i++) {
    // TODO: your code here
    result.push({ dozen: 0n, half: 0n, single: 0n, boxes: 0n });
  }
  return result;
}

const t = Number(data[0]);
const orders = new Array(t);
for (let i = 0; i < t; i++) orders[i] = BigInt(data[1 + i]);
const lines = packOrders(orders).map((p) => `${p.dozen} ${p.half} ${p.single} ${p.boxes}`);
process.stdout.write(lines.join("\n") + "\n");
