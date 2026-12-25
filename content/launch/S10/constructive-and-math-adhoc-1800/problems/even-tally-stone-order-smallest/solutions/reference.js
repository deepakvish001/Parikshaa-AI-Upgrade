const [n, q] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function possible(odd, even, parity, want) {
  const fromOdd = Math.floor((odd + parity) / 2);
  const low = fromOdd + (parity === 1 || odd > 0 ? 0 : even);
  const high = fromOdd + (parity === 0 || odd > 0 ? even : 0);
  return low <= want && want <= high;
}

// Return the order, or null when impossible.
function stoneOrder(n, q) {
  let odd = Math.floor((n + 1) / 2), even = Math.floor(n / 2);
  if (!possible(odd, even, 0, q)) return null;
  let nextOdd = 1, nextEven = 2, parity = 0;
  const order = [];
  for (let step = 0; step < n; step++) {
    let flip = odd > 0 && !(even > 0 && nextEven < nextOdd) ? 1 : 0;
    let after = parity ^ flip;
    if (!possible(odd - flip, even - 1 + flip, after, q - (after === 0 ? 1 : 0))) {
      flip ^= 1;
      after = parity ^ flip;
    }
    if (flip) {
      order.push(nextOdd);
      nextOdd += 2;
      odd--;
    } else {
      order.push(nextEven);
      nextEven += 2;
      even--;
    }
    parity = after;
    q -= parity === 0 ? 1 : 0;
  }
  return order;
}

const res = stoneOrder(n, q);
console.log(res === null ? "-1" : res.join(" "));
