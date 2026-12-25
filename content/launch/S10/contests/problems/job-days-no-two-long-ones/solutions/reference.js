const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[i] is the hours of job i + 1. Return the number of plans modulo 10^9 + 7.
function countPlans(H, R, h) {
  const M = 1000000007;
  const n = h.length;
  const before = new Array(n + 1).fill(0);
  const every = new Array(n + 2).fill(0);
  const calm = new Array(n + 2).fill(0);
  for (let i = 0; i < n; i++) before[i + 1] = before[i] + h[i];
  every[1] = 1;
  calm[1] = 1;
  let low = 0;
  let mid = 0;
  let normal = 1;
  let lng = 0;
  for (let i = 1; i <= n; i++) {
    while (before[i] - before[low] > R) low++;
    while (before[i] - before[mid] > H) mid++;
    normal = (every[i] - every[mid] + M) % M;
    lng = (calm[mid] - calm[low] + M) % M;
    every[i + 1] = (every[i] + normal + lng) % M;
    calm[i + 1] = (calm[i] + normal) % M;
  }
  return (normal + lng) % M;
}

console.log(countPlans(data[1], data[2], data.slice(3)));
