const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] students stand at counter i, at most c[i] fit. Return the smallest sum of turn numbers or -1 (a BigInt or a number).
function totalTurns(n, k, a, c) {
  let room = 0, high = 0, low = 0;
  for (let i = 0; i < n; i++) {
    room += c[i] - a[i];
    high = Math.max(high, c[i]);
  }
  if (room < k) return -1;
  while (low < high) {
    const mid = Math.floor((low + high + 1) / 2);
    let need = 0;
    for (let i = 0; i < n; i++) need += Math.min(c[i], Math.max(a[i], mid)) - a[i];
    if (need <= k) low = mid;
    else high = mid - 1;
  }
  let total = 0n, used = 0;
  for (let i = 0; i < n; i++) {
    const top = Math.min(c[i], Math.max(a[i], low));
    used += top - a[i];
    total += BigInt((top * (top + 1)) / 2 - (a[i] * (a[i] + 1)) / 2);
  }
  return total + BigInt(k - used) * BigInt(low + 1);
}

const n = data[0], k = data[1];
console.log(String(totalTurns(n, k, data.slice(2, 2 + n), data.slice(2 + n, 2 + 2 * n))));
