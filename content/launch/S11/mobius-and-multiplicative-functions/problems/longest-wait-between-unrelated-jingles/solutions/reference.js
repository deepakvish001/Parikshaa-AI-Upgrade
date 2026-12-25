const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function longestWait(beats) {
  let top = 0;
  for (const x of beats) top = Math.max(top, x + 1);
  const mu = new Int32Array(top);
  const count = new Int32Array(top);
  const divisors = Array.from({ length: top }, () => []);
  mu[1] = 1;
  for (let d = 1; d < top; d++) {
    for (let x = 2 * d; x < top; x += d) mu[x] -= mu[d];
    if (mu[d]) for (let x = d; x < top; x += d) divisors[x].push(d);
  }
  const n = beats.length;
  for (let i = 1; i < n; i++) for (const d of divisors[beats[i]]) count[d]++;
  const drop = (position) => {
    for (const d of divisors[beats[position]]) count[d]--;
  };
  let best = 0;
  for (let i = 0; i < n; i++) {
    while (i + best + 1 < n) {
      let total = 0;
      for (const d of divisors[beats[i]]) total += mu[d] * count[d];
      if (total <= 0) break;
      drop(i + best + 1);
      best++;
    }
    if (i + best + 1 < n) drop(i + best + 1);
  }
  return best > 0 ? best : -1;
}

console.log(String(longestWait(data.slice(1, 1 + data[0]))));
