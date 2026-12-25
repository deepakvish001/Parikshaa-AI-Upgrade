const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Item i is there from day a[i] to day b[i]. Return [fewest visit days, number of such sets].
function planVisits(a, b) {
  const mod = 1000000007;
  let end = 0;
  for (const t of b) end = Math.max(end, t);
  end++;
  const start = new Int32Array(end + 1);
  const fewest = new Int32Array(end + 1);
  for (let i = 0; i < a.length; i++) start[b[i]] = Math.max(start[b[i]], a[i]);
  const total = new Array(end + 2).fill(0);
  total[1] = 1;
  let low = 0;
  let stop = 0;
  let ways = 0;
  for (let y = 1; y <= end; y++) {
    low = Math.max(low, start[y - 1]);
    const least = fewest[low];
    while (stop < y && fewest[stop] <= least) stop++;
    fewest[y] = least + 1;
    ways = (total[stop] - total[low] + mod) % mod;
    total[y + 1] = (total[y] + ways) % mod;
  }
  return [fewest[end] - 1, ways];
}

const n = data[0];
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(data[1 + 2 * i]);
  b.push(data[2 + 2 * i]);
}
console.log(planVisits(a, b).join(" "));
