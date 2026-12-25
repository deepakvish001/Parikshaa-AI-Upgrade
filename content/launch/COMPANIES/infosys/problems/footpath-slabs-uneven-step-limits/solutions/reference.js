const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h holds n heights. Return the number of bricks.
function minBricks(n, up, down, h) {
  const b = h.slice();
  for (let i = 1; i < n; i++) b[i] = Math.max(b[i], b[i - 1] - down);
  for (let i = n - 2; i >= 0; i--) b[i] = Math.max(b[i], b[i + 1] - up);
  let total = 0;
  for (let i = 0; i < n; i++) total += b[i] - h[i];
  return total;
}

const [n, up, down] = data;
console.log(String(minBricks(n, up, down, data.slice(3))));
