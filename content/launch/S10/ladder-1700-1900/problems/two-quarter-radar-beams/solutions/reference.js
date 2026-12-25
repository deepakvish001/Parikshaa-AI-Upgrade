const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bestTwoBeams(planes) {
  const half = (a) => (a[1] < 0 || (a[1] === 0 && a[0] < 0) ? 1 : 0);
  const order = (a, b) => half(a) - half(b) || Math.sign(a[1] * b[0] - a[0] * b[1]);
  const rays = [];
  for (const p of [...planes].sort(order)) {
    if (rays.length && order(rays[rays.length - 1], p) === 0) rays[rays.length - 1][2] += p[2];
    else rays.push([...p]);
  }
  const k = rays.length;
  const reach = new Int32Array(2 * k);
  let r = 0;
  for (let i = 0; i < 2 * k; i++) {
    r = Math.max(r, i);
    const [ux, uy] = rays[i % k];
    while (r + 1 < i + k) {
      const [vx, vy] = rays[(r + 1) % k];
      if (ux * vy - uy * vx < 0 || ux * vx + uy * vy < 0) break;
      r++;
    }
    reach[i] = r;
  }
  const before = [0];
  for (let i = 0; i < 3 * k; i++) before.push(before[i] + rays[i % k][2]);
  const weight = [];
  for (let i = 0; i < 2 * k; i++) weight.push(before[reach[i] + 1] - before[i]);
  const window = new Int32Array(2 * k);
  let head = 0;
  let tail = 0;
  let pushed = 0;
  let cut = 0;
  let best = 0;
  for (let i = 0; i < k; i++) {
    const start = reach[i] + 1;
    const end = i + k - 1;
    let second = 0;
    if (start <= end) {
      cut = Math.max(cut, start);
      while (cut <= end && reach[cut] <= end) cut++;
      pushed = Math.max(pushed, start);
      for (; pushed < cut; pushed++) {
        while (tail > head && weight[window[tail - 1]] <= weight[pushed]) tail--;
        window[tail++] = pushed;
      }
      while (tail > head && window[head] < start) head++;
      if (tail > head) second = weight[window[head]];
      if (cut <= end) second = Math.max(second, before[end + 1] - before[cut]);
    }
    best = Math.max(best, weight[i] + second);
  }
  return best;
}

const planes = [];
for (let i = 0; i < data[0]; i++) planes.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(String(bestTwoBeams(planes)));
