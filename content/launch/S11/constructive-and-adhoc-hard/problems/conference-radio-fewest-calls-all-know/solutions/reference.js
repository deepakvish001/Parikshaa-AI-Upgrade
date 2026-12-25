const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the list of calls, each an array of keepers numbered from 1.
function radioCalls(n, k) {
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  if (n === 1) return [];
  if (n <= k) return [range(1, n)];
  const calls = [];
  if (k * k < n) {
    const core = k * k;
    const gather = [];
    for (let j = 0, a = core + 1; a <= n; j++, a += k - 1) gather.push([(j % core) + 1, ...range(a, Math.min(n, a + k - 2))]);
    const rows = range(0, k - 1).map((i) => range(0, k - 1).map((j) => i * k + j + 1));
    const columns = range(0, k - 1).map((j) => range(0, k - 1).map((i) => i * k + j + 1));
    return [...gather, ...rows, ...columns, ...gather];
  }
  const r = Math.ceil(n / k);
  const s = n - (r - 1) * k;
  let informed = 1;
  const rest = [];
  if (r - 1 + s <= k) {
    const mixed = [];
    for (let i = 0; i < r - 1; i++) {
      calls.push(range(i * k + 1, i * k + k));
      mixed.push(i * k + 1);
      for (let j = 2; j <= k; j++) rest.push(i * k + j);
    }
    mixed.push(...range((r - 1) * k + 1, n));
    calls.push(mixed);
  } else {
    const left = [];
    for (let g = 0; g < r; g++) {
      left.push(Math.floor((n - g + r - 1) / r));
      calls.push(range(0, left[g] - 1).map((j) => g + 1 + j * r));
    }
    while (left.every((x) => x > 0)) {
      const call = [];
      for (let g = 0; g < r; g++) {
        left[g]--;
        call.push(g + 1 + left[g] * r);
      }
      while (call.length < k) {
        let best = 0;
        for (let g = 1; g < r; g++) if (left[g] > left[best]) best = g;
        if (left[best] === 0) break;
        left[best]--;
        call.push(best + 1 + left[best] * r);
      }
      calls.push(call);
    }
    informed = calls[r][0];
    for (let g = 0; g < r; g++) for (let j = 0; j < left[g]; j++) rest.push(g + 1 + j * r);
  }
  for (let a = 0; a < rest.length; a += k - 1) calls.push([informed, ...rest.slice(a, a + k - 1)]);
  return calls;
}

const out = [];
for (let c = 0; c < data[0]; c++) {
  const calls = radioCalls(data[1 + 2 * c], data[2 + 2 * c]);
  out.push(String(calls.length));
  for (const call of calls) out.push(call.length + " " + call.join(" "));
}
console.log(out.join("\n"));
