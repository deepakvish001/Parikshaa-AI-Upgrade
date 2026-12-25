const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// [number of posts, position of the top post]
function bestArch(n, h) {
  const chains = (order) => {
    const len = new Array(n), ends = [];
    for (const i of order) {
      let lo = 0, hi = ends.length;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (ends[mid] < h[i]) lo = mid + 1;
        else hi = mid;
      }
      ends[lo] = h[i];
      len[i] = lo + 1;
    }
    return len;
  };
  const order = [...Array(n).keys()];
  const left = chains(order);
  const right = chains(order.slice().reverse());
  let best = 0, where = 0;
  for (let i = 0; i < n; i++) {
    const size = 2 * Math.min(left[i], right[i]) - 1;
    if (size > best) [best, where] = [size, i + 1];
  }
  return [best, where];
}

console.log(bestArch(data[0], data.slice(1)).join(" "));
