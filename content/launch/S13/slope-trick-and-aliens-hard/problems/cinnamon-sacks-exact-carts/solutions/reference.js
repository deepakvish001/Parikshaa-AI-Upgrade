const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [wear, the k numbers of sacks], or [-1, []] if it is impossible.
function loadCarts(n, k, least, weight) {
  if (k * least > n) return [-1, []];
  const before = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) before[i + 1] = before[i] + weight[i];
  // exact for whole numbers below 2^53: the remainder is taken off first
  const floorDiv = (a, b) => {
    const r = a % b;
    return (a - r) / b - (r < 0 ? 1 : 0);
  };
  const value = new Float64Array(n + 1), since = new Float64Array(n + 1);
  const carts = new Int32Array(n + 1), back = new Int32Array(n + 1), line = new Int32Array(n + 1);
  // the cuts of a cheapest loading with this fee; side = 1: fewest carts, side = -1: most carts
  const loading = (fee, side) => {
    let head = 0, tail = 0;
    for (let end = least; end <= n; end++) {
      const fresh = end - least;
      if (fresh === 0 || fresh >= least) {
        let start = -1;
        while (tail > head) {
          const old = line[tail - 1];
          const rise = value[fresh] - value[old], run = 2 * (before[fresh] - before[old]);
          const winsTie = carts[fresh] < carts[old];
          if (run === 0) start = rise < 0 || (rise === 0 && winsTie) ? -1 : Infinity;
          else start = winsTie ? -floorDiv(-rise, run) : floorDiv(rise, run) + 1;
          if (start > since[tail - 1]) break;
          tail--;
          start = -1;
        }
        line[tail] = fresh;
        since[tail++] = start;
      }
      const load = before[end];
      while (head + 1 < tail && since[head + 1] <= load) head++;
      const cut = line[head];
      value[end] = value[cut] - 2 * load * before[cut] + 2 * load * load + fee;
      carts[end] = carts[cut] + side;
      back[end] = cut;
    }
    const cuts = [n];
    while (cuts[cuts.length - 1] !== 0) cuts.push(back[cuts[cuts.length - 1]]);
    return cuts.reverse();
  };
  let lo = -before[n] * before[n] - 1, hi = before[n] * before[n] + 1;
  while (lo < hi) {
    const fee = Math.floor((lo + hi) / 2);
    if (loading(fee, 1).length - 1 <= k) hi = fee;
    else lo = fee + 1;
  }
  const few = loading(lo, 1), many = loading(lo, -1);
  const ahead = k - (few.length - 1);
  let i = 0;
  while (few[i + 1] < many[i + 1 + ahead]) i++;
  const cuts = many.slice(0, i + ahead + 1).concat(few.slice(i + 1));
  let wear = 0;
  const sizes = [];
  for (let c = 0; c < k; c++) {
    const load = before[cuts[c + 1]] - before[cuts[c]];
    wear += load * load;
    sizes.push(cuts[c + 1] - cuts[c]);
  }
  return [wear, sizes];
}

const [wear, sizes] = loadCarts(data[0], data[1], data[2], data.slice(3));
console.log(String(wear));
if (wear >= 0) console.log(sizes.join(" "));
