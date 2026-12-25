const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Division of BigInts rounded down; m is positive.
const down = (a, m) => (a >= 0n ? a / m : -((-a + m - 1n) / m));

// Sum of floor((a * i + b) / m) for i = 0 .. n - 1, in BigInt.
function floorSum(n, m, a, b) {
  let total = 0n;
  while (true) {
    const qa = down(a, m), qb = down(b, m);
    total += qa * ((n * (n - 1n)) / 2n) + qb * n;
    a -= qa * m;
    b -= qb * m;
    const top = a * n + b;
    if (top < m) return total;
    n = top / m;
    b = top % m;
    [m, a] = [a, m];
  }
}

// Lower envelope of the lines [p, q, d, since], meaning (p * x + q) / d, over low..high.
function envelope(lines, low, high) {
  lines.sort((a, b) => (a[0] * b[2] !== b[0] * a[2] ? b[0] * a[2] - a[0] * b[2] : a[1] * b[2] - b[1] * a[2]));
  const kept = [];
  let lastP = 0, lastD = 0;
  for (const line of lines) {
    if (lastD !== 0 && line[0] * lastD === lastP * line[2]) continue;
    lastP = line[0];
    lastD = line[2];
    line[3] = low;
    while (kept.length) {
      const top = kept[kept.length - 1];
      const k = top[0] * line[2] - line[0] * top[2];
      const first = Math.ceil((line[1] * top[2] - top[1] * line[2]) / k);
      if (first <= top[3]) {
        kept.pop();
        continue;
      }
      line[3] = first;
      break;
    }
    if (line[3] <= high) kept.push(line);
  }
  return kept;
}

// side is W; rules[i] = [a, b, c]. Return the number of legal points as a BigInt.
function countPegs(side, rules) {
  let low = -side, high = side;
  const ceilings = [[0, side, 1, 0]], floors = [[0, side, 1, 0]];
  for (const [a, b, c] of rules) {
    if (b > 0) ceilings.push([-a, c, b, 0]);
    else if (b < 0) floors.push([-a, c, -b, 0]);
    else if (a > 0) high = Math.min(high, Math.floor(c / a));
    else low = Math.max(low, Math.ceil(c / a));
  }
  if (low > high) return 0n;
  const up = envelope(ceilings, low, high), dn = envelope(floors, low, high);
  let total = 0n;
  let x = low, i = 0, j = 0;
  while (x <= high) {
    let end = high;
    if (i + 1 < up.length) end = Math.min(end, up[i + 1][3] - 1);
    if (j + 1 < dn.length) end = Math.min(end, dn[j + 1][3] - 1);
    const u = up[i], v = dn[j];
    const k = u[0] * v[2] + v[0] * u[2], m = -(u[1] * v[2] + v[1] * u[2]);
    let left = x, right = end;
    if (k > 0) left = Math.max(left, Math.ceil(m / k));
    else if (k < 0) right = Math.min(right, Math.floor(m / k));
    else if (m > 0) right = left - 1;
    if (left <= right) {
      const width = BigInt(right - left + 1);
      total += width + floorSum(width, BigInt(u[2]), BigInt(u[0]), BigInt(u[0] * left + u[1])) + floorSum(width, BigInt(v[2]), BigInt(v[0]), BigInt(v[0] * left + v[1]));
    }
    x = end + 1;
    if (i + 1 < up.length && up[i + 1][3] === x) i++;
    if (j + 1 < dn.length && dn[j + 1][3] === x) j++;
  }
  return total;
}

const [n, side] = data;
const rules = [];
for (let i = 0; i < n; i++) rules.push([data[2 + 3 * i], data[3 + 3 * i], data[4 + 3 * i]]);
console.log(String(countPegs(side, rules)));
