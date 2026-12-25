const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function fewestCables(n, a) {
  let rises = 0, top = 0;
  for (let i = 0; i < n; i++) {
    const step = a[i] - a[(i + n - 1) % n];
    rises += Math.max(step, 0);
    top = Math.max(top, a[i]);
  }
  return Math.max(rises, top);
}

console.log(String(fewestCables(data[0], data.slice(1))));
