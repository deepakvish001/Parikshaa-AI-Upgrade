const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the list of patterns, or an empty list if there is no such test.
function leverWalk(n, a, b, f) {
  const order = [];
  const low = (x) => x & -x;
  const parity = (x) => {
    let p = 0;
    for (; x; x &= x - 1) p ^= 1;
    return p;
  };
  // every pattern over the levers in free, from a to b (different parity)
  const full = (a, b, free) => {
    const d = low(a ^ b), rest = free ^ d;
    if (rest === 0) {
      order.push(a, b);
      return;
    }
    const c = a ^ low(rest);
    full(a, c, rest);
    full(c ^ d, b, rest);
  };
  // the same without f; a and b have the other parity than f
  const skip = (a, b, free) => {
    const d = low(a ^ b), rest = free ^ d;
    const one = low(rest), two = low(rest ^ one);
    if (two === 0) {
      order.push(a, a ^ b ^ f, b);
      return;
    }
    if (((a ^ f) & d) === 0) {
      const c = a ^ one ^ two;
      skip(a, c, rest);
      full(c ^ d, b, rest);
    } else {
      let c = a ^ one;
      if (c === (b ^ d)) c = a ^ two;
      full(a, c, rest);
      skip(c ^ d, b, rest);
    }
  };
  if (parity(a) === parity(f) || parity(b) === parity(f)) return [];
  skip(a, b, 2 ** n - 1);
  return order;
}

const order = leverWalk(...data);
console.log(order.length ? order.join(" ") : "-1");
