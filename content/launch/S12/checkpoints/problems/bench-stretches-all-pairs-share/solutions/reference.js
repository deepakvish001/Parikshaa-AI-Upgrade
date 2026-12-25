const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of friendly blocks.
function friendlyStretches(c) {
  let top = 2;
  for (const x of c) top = Math.max(top, x + 1);
  const mu = new Int32Array(top);
  const cnt = new Int32Array(top);
  const divisors = Array.from({ length: top }, () => []);
  mu[1] = 1;
  for (let d = 1; d < top; d++) {
    for (let m = 2 * d; m < top; m += d) mu[m] -= mu[d];
    if (mu[d]) for (let m = d; m < top; m += d) divisors[m].push(d);
  }
  let left = 0;
  let total = 0;
  for (let right = 0; right < c.length; right++) {
    for (;;) {
      let coprime = 0;
      for (const d of divisors[c[right]]) coprime += mu[d] * cnt[d];
      if (coprime === 0) break;
      for (const d of divisors[c[left]]) cnt[d]--;
      left++;
    }
    for (const d of divisors[c[right]]) cnt[d]++;
    total += right - left + 1;
  }
  return total;
}

console.log(String(friendlyStretches(data.slice(1))));
