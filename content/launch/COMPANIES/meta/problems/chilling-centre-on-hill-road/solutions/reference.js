const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function push(h, f, less) {
  let i = h.length;
  h.push(f);
  while (i > 0) {
    const up = (i - 1) >> 1;
    if (!less(f, h[up])) break;
    h[i] = h[up];
    i = up;
  }
  h[i] = f;
}

function pop(h, less) {
  const top = h[0];
  const last = h.pop();
  if (!h.length) return top;
  let i = 0;
  for (;;) {
    let c = 2 * i + 1;
    if (c >= h.length) break;
    if (c + 1 < h.length && less(h[c + 1], h[c])) c++;
    if (!less(h[c], last)) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = last;
  return top;
}

// farms holds [x, w] in joining order. Return [points, total]: the best point after each farm, and the sum
// of all the daily costs as a BigInt (it can pass 2^53).
function centreReport(a, b, farms) {
  const bigger = (s, t) => s[0] > t[0];
  const smaller = (s, t) => s[0] < t[0];
  const low = [];
  const high = [];
  let lowCans = 0;
  let lowSum = 0;
  let highCans = 0;
  let highSum = 0;
  const result = [];
  let total = 0n;
  for (const [x, w] of farms) {
    if (low.length && x <= low[0][0]) {
      push(low, [x, w], bigger);
      lowCans += w;
      lowSum += x * w;
    } else {
      push(high, [x, w], smaller);
      highCans += w;
      highSum += x * w;
    }
    const needCans = b * (lowCans + highCans);
    while ((a + b) * lowCans < needCans) {
      const f = pop(high, smaller);
      push(low, f, bigger);
      lowCans += f[1];
      lowSum += f[0] * f[1];
      highCans -= f[1];
      highSum -= f[0] * f[1];
    }
    while ((a + b) * (lowCans - low[0][1]) >= needCans) {
      const f = pop(low, bigger);
      push(high, f, smaller);
      lowCans -= f[1];
      lowSum -= f[0] * f[1];
      highCans += f[1];
      highSum += f[0] * f[1];
    }
    const p = low[0][0];
    total += BigInt(a * (p * lowCans - lowSum) + b * (highSum - p * highCans));
    result.push(p);
  }
  return [result, total];
}

const [q, a, b] = data;
const farms = [];
for (let i = 0; i < q; i++) farms.push([data[3 + 2 * i], data[4 + 2 * i]]);
const [points, total] = centreReport(a, b, farms);
console.log(points.join("\n") + "\n" + total);
