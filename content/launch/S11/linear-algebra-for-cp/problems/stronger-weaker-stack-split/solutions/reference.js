const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// codes are BigInt values. Return a BigInt.
function bestWeakerBundle(codes) {
  let total = 0n;
  for (const c of codes) total ^= c;
  const top = total ? 1n << BigInt(total.toString(2).length - 1) : 0n;
  let pivot = 0n;
  const basis = [];
  for (const c of codes) {
    let v = c;
    if (v & top) {
      if (!pivot) pivot = v;
      v ^= pivot;
    }
    for (const b of basis) {
      const w = v ^ b;
      if (w < v) v = w;
    }
    if (v) basis.push(v);
  }
  basis.sort((a, b) => (a > b ? -1 : a < b ? 1 : 0));
  let best = 0n;
  for (const b of basis) {
    if ((best ^ b) > best) best ^= b;
  }
  return best;
}

const n = Number(data[0]);
console.log(String(bestWeakerBundle(data.slice(1, 1 + n).map((x) => BigInt(x)))));
