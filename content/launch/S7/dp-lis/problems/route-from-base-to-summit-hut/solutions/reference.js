const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The post numbers of the halts, or [] when there is no route.
function bestRoute(n, h) {
  if (n > 1 && h[0] >= h[n - 1]) return [];
  const reach = new Array(n).fill(0);
  const ends = [-h[n - 1]];
  reach[n - 1] = 1;
  for (let i = n - 2; i >= 0; i--) {
    if (h[i] >= h[n - 1]) continue;
    let lo = 0, hi = ends.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (ends[mid] < -h[i]) lo = mid + 1;
      else hi = mid;
    }
    ends[lo] = -h[i];
    reach[i] = lo + 1;
  }
  const route = [1];
  let need = reach[0] - 1, last = h[0];
  for (let i = 1; i < n; i++) {
    if (reach[i] === need && h[i] > last) {
      route.push(i + 1);
      need--;
      last = h[i];
    }
  }
  return route;
}

const route = bestRoute(data[0], data.slice(1));
if (route.length) console.log(route.length + "\n" + route.join(" "));
else console.log(-1);
