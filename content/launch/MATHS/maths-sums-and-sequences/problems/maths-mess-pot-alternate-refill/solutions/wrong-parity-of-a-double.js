const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the sugar percent after n days. n is a BigInt.
function sweetness(v, b, x0, c1, c2, n) {
  const p = b / v;
  const q = (v - b) / v;
  const steady = (q * c1 + c2) / (1 + q);
  const days = Number(n);
  let x = steady + (x0 - steady) * Math.pow(q, Math.floor(days / 2) * 2);
  if (days % 2 === 1) x = q * x + p * c1;
  return x;
}

const out = [];
for (let i = 0; i < Number(data[0]); i++) {
  const [v, b, x0, c1, c2] = data.slice(1 + 6 * i, 6 + 6 * i).map(Number);
  out.push(sweetness(v, b, x0, c1, c2, BigInt(data[6 + 6 * i])).toFixed(6));
}
console.log(out.join("\n"));
