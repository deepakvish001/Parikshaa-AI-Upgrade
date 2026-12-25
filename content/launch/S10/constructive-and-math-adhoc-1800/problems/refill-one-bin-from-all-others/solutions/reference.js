const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the picked bins (1..k) in order, or [-1].
function refillMoves(k, a, b) {
  let difference = 0;
  let low = 0;
  for (let i = 0; i < k; i++) {
    difference += a[i] - b[i];
    low = Math.max(low, a[i] - b[i]);
  }
  if (difference !== 0) return [-1];
  const mod = (x) => ((x % k) + k) % k;
  const rest = mod(a[0] - b[0]);
  for (let i = 0; i < k; i++) if (mod(a[i] - b[i]) !== rest) return [-1];
  const m = low + mod(rest - low);
  const due = Array.from({ length: m + 1 }, () => []);
  for (let i = 0; i < k; i++) {
    const picks = (b[i] - a[i] + m) / k;
    for (let t = 0; t < picks; t++) due[Math.min(m, a[i] + k * t + 1)].push(i + 1);
  }
  const order = [];
  for (let step = 1; step <= m; step++) {
    for (const bin of due[step]) order.push(bin);
    if (order.length > step) return [-1];
  }
  return order;
}

const k = data[0];
const order = refillMoves(k, data.slice(1, k + 1), data.slice(k + 1, 2 * k + 1));
if (order.length === 1 && order[0] === -1) console.log(-1);
else console.log(order.length ? order.length + "\n" + order.join(" ") : "0");
