const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the number of sacks on step i. Return [count, step, sacks], or [0] if there is none.
function winningMoves(n, k, a) {
  let total = 0;
  for (let i = 0; i < n; i++) if (Math.floor(i / k) % 2 === 1) total ^= a[i];
  let found = 0, step = 0, sacks = 0;
  for (let i = k; i < n; i++) {
    const c = Math.floor(i / k) % 2 === 1 ? a[i] - (a[i] ^ total) : (a[i - k] ^ total) - a[i - k];
    if (c > 0 && c <= a[i]) {
      found++;
      if (found === 1) { step = i; sacks = c; }
    }
  }
  return found === 0 ? [0] : [found, step, sacks];
}

const n = data[0], k = data[1];
console.log(winningMoves(n, k, data.slice(2, 2 + n)).join(" "));
