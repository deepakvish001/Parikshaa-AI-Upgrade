const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [heaviest, a[0], ..., a[n-1]], or [-1].
function rebuildRing(n, k, b) {
  let g = n;
  let r = k;
  while (r) [g, r] = [r, g % r];
  const rise = new Array(n).fill(0);
  const low = new Array(g).fill(0);
  const high = new Array(g).fill(0);
  for (let start = 0; start < g; start++) {
    let at = start;
    let value = 0;
    for (let step = 0; step < n / g; step++) {
      rise[at] = value;
      low[start] = Math.max(low[start], -value);
      high[start] = Math.max(high[start], value);
      value += b[(at + 1) % n] - b[at];
      at = (at + k) % n;
    }
    if (value !== 0) return [-1];
  }
  let first = 0;
  for (let j = 0; j < k; j++) first += rise[j];
  const times = k / g;
  const rest = b[0] - first;
  if (rest % times !== 0) return [-1];
  const need = rest / times;
  const lows = low.reduce((x, y) => x + y, 0);
  const highs = high.reduce((x, y) => x + y, 0);
  if (need < lows) return [-1];
  let top = Math.ceil((need + highs) / g);
  for (let s = 0; s < g; s++) top = Math.max(top, low[s] + high[s]);
  const shift = low.slice();
  let extra = need - lows;
  for (let s = 0; s < g; s++) {
    const add = Math.min(extra, top - high[s] - shift[s]);
    shift[s] += add;
    extra -= add;
  }
  const answer = [top];
  for (let i = 0; i < n; i++) answer.push(shift[i % g] + rise[i]);
  return answer;
}

const answer = rebuildRing(data[0], data[1], data.slice(2));
console.log(answer.length > 1 ? answer[0] + "\n" + answer.slice(1).join(" ") : "-1");
