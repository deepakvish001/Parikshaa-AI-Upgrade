const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the number of flowers in bed i. Return [count, smallest].
function winningPlucks(k, a) {
  const m = k + 1;
  let total = 0;
  for (const x of a) total ^= x % m;
  let cnt = 0;
  let least = 0;
  for (const x of a) {
    const g = x % m;
    const t = (g ^ total) >>> 0;
    if (total === 0 || t > k) continue;
    const r = t < g ? g - t : g + m - t;
    if (r > x) continue;
    cnt++;
    if (least === 0 || r < least) least = r;
  }
  return [cnt, least];
}

console.log(winningPlucks(data[1], data.slice(2)).join(" "));
