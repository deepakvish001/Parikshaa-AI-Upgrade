const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Help posts stand at every multiple of k. All four values are BigInt. Return a BigInt.
function minExtension(l, r, k, m) {
  let first = l / k;
  if (first * k < l) first++;
  let last = r / k;
  if (last * k > r) last--;
  const need = m - (last - first + 1n);
  if (need <= 0n) return 0n;
  const left = l - (first - 1n) * k;
  const right = (last + 1n) * k - r;
  if (need === 1n) return left < right ? left : right;
  return left + right + (need - 2n) * k;
}

const t = Number(data[0]);
const out = [];
for (let c = 0; c < t; c++) {
  const [l, r, k, m] = data.slice(1 + 4 * c, 5 + 4 * c).map((x) => BigInt(x));
  out.push(String(minExtension(l, r, k, m)));
}
console.log(out.join("\n"));
