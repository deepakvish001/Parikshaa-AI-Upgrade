const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function badTwice(h, w) {
  const tall = Math.max(0, h);
  const out = Math.max(0, h - w);
  return tall * tall - out * out;
}
// Return [p, q]: the chance that they meet, in lowest terms.
function meetChance(P, Q, a, b) {
  const total = 2 * P * Q;
  const good = total - badTwice(Q - a, P) - badTwice(P - b, Q);
  let x = good, y = total;
  while (y) [x, y] = [y, x % y];
  return [good / x, total / x];
}

const lines = [];
for (let k = 0; k < data[0]; k++) {
  const [P, Q, a, b] = data.slice(1 + 4 * k, 5 + 4 * k);
  lines.push(meetChance(P, Q, a, b).join(" "));
}
console.log(lines.join("\n"));
