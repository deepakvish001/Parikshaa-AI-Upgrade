const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function smallestBill(n, t, price) {
  let top = 0;
  for (const p of price) top += p;
  const can = new Uint8Array(top + 1);
  can[0] = 1;
  for (const p of price) {
    for (let s = top; s >= p; s--) if (can[s - p]) can[s] = 1;
  }
  for (let s = t; s <= top; s++) if (can[s]) return s;
  return -1;
}

console.log(smallestBill(data[0], data[1], data.slice(2)));
