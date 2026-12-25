const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each lane is [a, b, c]. Return the number of good ordered pairs.
function goodTrips(n, h, lanes) {
  const near = Array.from({ length: n + 1 }, () => []);
  for (const [a, b, c] of lanes) {
    near[a].push([b, c]);
    near[b].push([a, c]);
  }
  const atLeast = (sorted, need) => {
    let lo = 0;
    let hi = sorted.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (sorted[mid] < need) lo = mid + 1;
      else hi = mid;
    }
    return sorted.length - lo;
  };
  const gone = new Uint8Array(n + 1);
  const size = new Int32Array(n + 1);
  const todo = [1];
  let total = 0;
  while (todo.length > 0) {
    const order = [[todo.pop(), 0]];
    for (let i = 0; i < order.length; i++) {
      const [v, parent] = order[i];
      for (const [u] of near[v]) if (u !== parent && !gone[u]) order.push([u, v]);
    }
    for (const [v] of order) size[v] = 1;
    for (let i = order.length - 1; i > 0; i--) size[order[i][1]] += size[order[i][0]];
    let centre = 0;
    for (const [v] of order) if (size[v] * 2 >= order.length) centre = v;
    gone[centre] = 1;
    const everyLow = [0];
    const firsts = [];
    for (const [child, weight] of near[centre]) {
      if (gone[child]) continue;
      todo.push(child);
      const branch = [[child, centre, weight, Math.min(0, weight), Math.max(0, weight)]];
      for (let i = 0; i < branch.length; i++) {
        const [v, parent, s, low, high] = branch[i];
        for (const [u, c] of near[v]) {
          if (u !== parent && !gone[u]) {
            const t = s + c;
            branch.push([u, v, t, Math.min(low, t), Math.max(high, t)]);
          }
        }
      }
      const lows = Float64Array.from(branch, (x) => x[3]).sort();
      for (const [, , s, low, high] of branch) {
        everyLow.push(low);
        if (h + s - high >= 0) {
          firsts.push(-h - s);
          total -= atLeast(lows, -h - s);
        }
      }
    }
    const sorted = Float64Array.from(everyLow).sort();
    for (const need of firsts) total += atLeast(sorted, need);
    total += atLeast(sorted, -h) - 1;
  }
  return total;
}

const n = data[0];
const h = data[1];
const lanes = [];
for (let i = 2; i + 2 < data.length; i += 3) lanes.push([data[i], data[i + 1], data[i + 2]]);
console.log(String(goodTrips(n, h, lanes)));
