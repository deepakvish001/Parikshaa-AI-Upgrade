const [n, k, total] = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [heaviest, weights], or null.
function packCrates(n, k, total) {
  const rest = total - (k * (k - 1)) / 2, spare = n - k;
  if (rest < 0 || (spare === 0 && rest > 0)) return null;
  let heavy = 0, low = 0, top = k - 1, cap = k - 1;
  if (k > 0 && rest <= spare * (k - 1)) {
    heavy = 0;
  } else if (k === 0) {
    if (rest < n) return null;
    heavy = spare;
    low = 1;
    top = Math.ceil(rest / n);
    cap = 0;
  } else {
    heavy = Math.min(spare, Math.floor(rest / (k + 1)));
    if (heavy === 0) return null;
    low = k + 1;
    const over = rest - spare * (k - 1);
    top = Math.max(k + 1, k - 1 + Math.ceil(over / heavy));
  }
  let left = rest - heavy * low;
  const w = [];
  for (let i = 0; i < k; i++) w.push(i);
  for (let i = 0; i < spare; i++) {
    const base = i < heavy ? low : 0, roof = i < heavy ? top : cap;
    const add = Math.min(left, roof - base);
    left -= add;
    w.push(base + add);
  }
  return [top, w];
}

const res = packCrates(n, k, total);
console.log(res === null ? "-1" : res[0] + "\n" + res[1].join(" "));
