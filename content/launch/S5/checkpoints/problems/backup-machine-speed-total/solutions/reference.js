const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the sum of backup speeds over all blocks.
function backupTotal(speed) {
  const n = speed.length;
  const left = new Int32Array(n + 2);
  const right = new Int32Array(n + 2);
  for (let i = 0; i < n + 2; i++) {
    left[i] = i - 1;
    right[i] = i + 1;
  }
  const order = speed.map((_, i) => i + 1);
  order.sort((p, q) => speed[p - 1] - speed[q - 1] || p - q);
  let total = 0;
  for (const x of order) {
    const a = left[x];
    const b = right[x];
    let blocks = 0;
    if (a >= 1) blocks += (a - left[a]) * (b - x);
    if (b <= n) blocks += (right[b] - b) * (x - a);
    total += blocks * speed[x - 1];
    right[a] = b;
    left[b] = a;
  }
  return total;
}

console.log(backupTotal(data.slice(1)));
