const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a[i], b[i] (BigInt): the sides of plot i + 1, k is a BigInt. Return [count, plot, c].
function winningCuts(n, k, a, b) {
  const plots = [];
  let total = 0n;
  for (let i = 0; i < n; i++) {
    let x = a[i] > b[i] ? a[i] : b[i];
    let y = a[i] > b[i] ? b[i] : a[i];
    const steps = [];
    while (y) {
      steps.push(x / y);
      [x, y] = [y, x % y];
    }
    let value = 0n;
    let below = 0n;
    for (let j = steps.length - 1; j >= 0; j--) {
      below = value;
      const m = steps[j] % (k + 1n);
      if (m === 0n) value = below;
      else value = m <= below ? m - 1n : m;
    }
    plots.push([steps[0], below, value]);
    total ^= value;
  }
  let count = 0;
  let first = 0;
  let cut = 0n;
  for (let i = 0; i < n; i++) {
    const [q,below,value] = plots[i];
    const target = total ^ value;
    if (target === value || target > k) continue;
    const m = target === below ? 0n : target < below ? target + 1n : target;
    const c = ((q % (k + 1n)) - m + (k + 1n)) % (k + 1n);
    if (c <= q) {
      count++;
      if (!first) {
        first = i + 1;
        cut = c;
      }
    }
  }
  return [count, first, cut];
}

const n = Number(data[0]);
const a = [];
const b = [];
for (let i = 0; i < n; i++) {
  a.push(BigInt(data[2 + 2 * i]));
  b.push(BigInt(data[3 + 2 * i]));
}
console.log(winningCuts(n, BigInt(data[1]), a, b).map(String).join(" "));
