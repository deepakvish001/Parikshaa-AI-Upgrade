function nightRound(ward, orders) {
  const seen = [];
  const done = new Set();
  for (const p of ward) {
    seen.push(p);
    if (done.has(p)) continue;
    done.add(p);
    for (const [op, x] of orders.get(p) || []) {
      if (op === "A") ward.add(x);
      else if (op === "D") ward.delete(x);
      else {
        ward.delete(x);
        ward.add(x);
      }
    }
  }
  return seen;
}

const lines = require("fs").readFileSync(0, "utf8").split("\n");
const [n, q] = lines[0].split(" ").map(Number);
const ward = new Set((lines[1] || "").split(" ").filter(Boolean).map(Number));
const orders = new Map();
for (let i = 0; i < q; i++) {
  const [p, op, x] = lines[2 + i].split(" ");
  if (!orders.has(Number(p))) orders.set(Number(p), []);
  orders.get(Number(p)).push([op, Number(x)]);
}
const seen = nightRound(ward, orders) || [];
console.log(seen.length ? seen.join(" ") : "none");
console.log(ward.size ? [...ward].join(" ") : "none");
