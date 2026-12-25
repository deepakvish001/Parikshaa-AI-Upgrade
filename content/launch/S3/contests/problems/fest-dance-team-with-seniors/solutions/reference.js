const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// h[i] is a height, year[i] is 'S' or 'J'. Team of k with at least m seniors.
function smallestGap(h, year, k, m) {
  const n = h.length;
  const order = h.map((x, i) => [x, year[i]]).sort((a, b) => a[0] - b[0]);
  const seniors = [];
  for (let i = 0; i < n; i++) if (order[i][1] === "S") seniors.push(i);
  let best = -1;
  let first = 0;
  for (let low = 0; low < n; low++) {
    let right = low + k - 1;
    if (m > 0) {
      while (first < seniors.length && seniors[first] < low) first++;
      if (first + m > seniors.length) break;
      right = Math.max(right, seniors[first + m - 1]);
    }
    if (right >= n) break;
    const gap = order[right][0] - order[low][0];
    if (best < 0 || gap < best) best = gap;
  }
  return best;
}

const n = Number(data[0]);
const h = data.slice(3, 3 + n).map(Number);
console.log(smallestGap(h, data[3 + n], Number(data[1]), Number(data[2])));
