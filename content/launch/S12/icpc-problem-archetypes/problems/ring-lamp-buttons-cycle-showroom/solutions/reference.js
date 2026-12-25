const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// s[i] is "1" if lamp i is on. Return the fewest presses, or -1.
function fewestPresses(n, k, s) {
  const x = new Int32Array(n);
  const seen = new Uint8Array(n);
  const diff = (i) => (s[i] !== s[(i + n - 1) % n] ? 1 : 0);
  let total = 0;
  let classes = 0;
  let cheapest = n;
  for (let start = 0; start < n; start++) {
    if (seen[start]) continue;
    seen[start] = 1;
    classes++;
    let length = 1;
    let ones = 0;
    for (let i = (start + k) % n; i !== start; i = (i + k) % n) {
      seen[i] = 1;
      x[i] = x[(i - k + n) % n] ^ diff(i);
      ones += x[i];
      length++;
    }
    if ((x[(start - k + n) % n] ^ diff(start)) !== 0) return -1;
    total += Math.min(ones, length - ones);
    cheapest = Math.min(cheapest, Math.abs(length - 2 * ones));
  }
  let first = 0;
  for (let j = 0; j < k; j++) first ^= x[(n - j) % n];
  const count = new Int32Array(classes);
  for (let i = 0; i < n; i++) count[i % classes] += x[i];
  let flipped = 0;
  for (let r = 0; r < classes; r++) if (n / classes - count[r] < count[r]) flipped ^= 1;
  const perClass = k / classes;
  if ((first ^ (perClass & flipped) ^ Number(s[0])) !== 0) {
    if (perClass % 2 === 0) return -1;
    total += cheapest;
  }
  return total;
}

console.log(fewestPresses(Number(data[0]), Number(data[1]), data[2]));
