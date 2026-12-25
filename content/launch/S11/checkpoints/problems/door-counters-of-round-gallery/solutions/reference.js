const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countNights(n, uses) {
  let used = 0;
  let blocks = 0;
  let odd = 0;
  for (let i = 0; i < n; i++) {
    const before = uses[(i + n - 1) % n];
    if (uses[i] > 0) {
      used++;
      if (before === 0) blocks++;
    }
    if ((uses[i] + before) % 2) odd++;
  }
  if (blocks > 1 || odd > 2) return 0;
  if (odd === 2) return 2;
  if (used === 0 || used === n) return n;
  return used + 1;
}

console.log(countNights(data[0], data.slice(1)));
