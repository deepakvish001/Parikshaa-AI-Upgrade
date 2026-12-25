const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function root(x) {
  let r = BigInt(Math.floor(Math.sqrt(Number(x))));
  while (r > 0n && r * r > x) r--;
  while ((r + 1n) * (r + 1n) <= x) r++;
  return r;
}
// low and high are BigInt. Return (as a BigInt) how many lockers from low to high are open at the end.
function openLockers(low, high) {
  const upto = (x) => root(x) + root(x / 2n);
  return upto(high) - upto(low - 1n);
}

const q = Number(data[0]);
const out = [];
for (let t = 0; t < q; t++) out.push(openLockers(BigInt(data[1 + 2 * t]), BigInt(data[2 + 2 * t])).toString());
console.log(out.join("\n"));
