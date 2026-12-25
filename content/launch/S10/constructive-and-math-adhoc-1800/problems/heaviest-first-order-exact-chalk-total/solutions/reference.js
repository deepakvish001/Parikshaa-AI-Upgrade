const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the stones in order, or [-1].
function heaviestOrder(n, total) {
  if (total < n || total > (n * (n + 1)) / 2) return [-1];
  let need = total - n;
  let lo = 1;
  let hi = n;
  const order = [];
  for (let left = n; left >= 2; left--) {
    const run = lo - 1;
    const most = (left - 1) * run + ((left - 1) * (left - 2)) / 2;
    const extra = need - most;
    if (extra <= 0) {
      order.push(hi--);
      need -= run;
    } else if (extra < left - 1) {
      const pick = hi - extra;
      order.push(pick);
      for (let stone = lo; stone <= hi; stone++) if (stone !== pick) order.push(stone);
      return order;
    } else {
      order.push(lo++);
      need -= run + 1;
    }
  }
  order.push(lo);
  return order;
}

console.log(heaviestOrder(data[0], data[1]).join(" "));
