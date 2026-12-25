const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Tickets 1..n that are divisible by k and have digit sum s.
function countWinners(n, k, s) {
  const block = 10 ** Math.floor(String(n).length / 2);
  const top = Math.floor(n / block);
  const rest = n % block;
  const size = Math.max(block, top + 1);
  const digits = new Int32Array(size);
  for (let i = 1; i < size; i++) digits[i] = digits[Math.floor(i / 10)] + (i % 10);
  const table = new Map();
  for (let lo = 0; lo < block; lo++) {
    const key = digits[lo] * k + (lo % k);
    table.set(key, (table.get(key) || 0) + 1);
  }
  let total = 0;
  for (let hi = 0; hi < top; hi++) {
    const want = s - digits[hi];
    if (want >= 0) total += table.get(want * k + ((k - ((hi * block) % k)) % k)) || 0;
  }
  const want = s - digits[top];
  for (let lo = 0; lo <= rest; lo++) if (digits[lo] === want && (top * block + lo) % k === 0) total++;
  return total;
}

console.log(String(countWinners(data[0], data[1], data[2])));
