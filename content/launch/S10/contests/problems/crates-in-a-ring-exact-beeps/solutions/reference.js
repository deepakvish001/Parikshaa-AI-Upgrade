const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the crates 1..n in ring order with exactly k odd-sum pairs, or [].
function beepRing(n, k) {
  if (k % 2 || k < 2 || k > 2 * Math.floor(n / 2)) return [];
  const order = [];
  for (let x = 1; x <= k - 2; x++) order.push(x);
  for (let x = k - 1; x <= n; x += 2) order.push(x);
  for (let x = k; x <= n; x += 2) order.push(x);
  return order;
}

const out = [];
for (let i = 0; i < data[0]; i++) {
  const order = beepRing(data[1 + 2 * i], data[2 + 2 * i]);
  out.push(order.length ? order.join(" ") : "-1");
}
console.log(out.join("\n"));
