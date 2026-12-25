const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// kind[i] is "B" or "S". Return the total kilos still waiting at the end.
function unmatchedKilos(kind, price, kilos) {
  const push = (h, x) => {
    let at = h.length;
    h.push(x);
    while (at > 0 && h[(at - 1) >> 1][0] > x[0]) {
      h[at] = h[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    h[at] = x;
  };
  const pop = (h) => {
    const x = h.pop();
    if (!h.length) return;
    let at = 0;
    while (2 * at + 1 < h.length) {
      let c = 2 * at + 1;
      if (c + 1 < h.length && h[c + 1][0] < h[c][0]) c++;
      if (h[c][0] >= x[0]) break;
      h[at] = h[c];
      at = c;
    }
    h[at] = x;
  };
  const buy = [], sell = [];
  let total = 0;
  for (let i = 0; i < kind.length; i++) {
    const sign = kind[i] === "B" ? 1 : -1;
    const own = kind[i] === "B" ? buy : sell;
    const other = kind[i] === "B" ? sell : buy;
    let left = kilos[i];
    while (left > 0 && other.length && other[0][0] <= sign * price[i]) {
      const traded = Math.min(left, other[0][1]);
      left -= traded;
      total -= traded;
      other[0][1] -= traded;
      if (other[0][1] === 0) pop(other);
    }
    total += left;
    if (left > 0) push(own, [-sign * price[i], left]);
  }
  return total;
}

const n = Number(data[0]);
const kind = [], price = [], kilos = [];
for (let i = 0; i < n; i++) {
  kind.push(data[1 + 3 * i]);
  price.push(Number(data[2 + 3 * i]));
  kilos.push(Number(data[3 + 3 * i]));
}
console.log(String(unmatchedKilos(kind, price, kilos)));
