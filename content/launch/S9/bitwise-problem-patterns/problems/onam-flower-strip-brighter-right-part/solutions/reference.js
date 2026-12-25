const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[i] is the shade of tile i + 1. Return the number of choices (i, j, r).
function countCuts(n, a) {
  const m = n + 1;
  const prefix = new Int32Array(m);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
  let order = new Int32Array(m), nextOrder = new Int32Array(m);
  for (let i = 0; i < m; i++) order[i] = i;
  let starts = [0];
  const upto = new Int32Array(2 * m), zeros = new Int32Array(m), ones = new Int32Array(m);
  let total = 0;
  for (let h = 29; h >= 0; h--) {
    const seen = [0, 0];
    for (let i = 0; i < m; i++) {
      seen[(prefix[i] >> h) & 1]++;
      upto[2 * i] = seen[0];
      upto[2 * i + 1] = seen[1];
    }
    const nextStarts = [];
    let filled = 0;
    for (let g = 0; g < starts.length; g++) {
      const first = starts[g], last = g + 1 < starts.length ? starts[g + 1] : m;
      const cnt = [0, 0], summed = [0, 0];
      let z = 0, o = 0;
      for (let at = first; at < last; at++) {
        const r = order[at];
        const own = (prefix[r] >> h) & 1, other = own ^ 1;
        total += cnt[other] * upto[2 * r + other] - summed[other];
        cnt[own]++;
        summed[own] += upto[2 * r + own];
        if (own) ones[o++] = r;
        else zeros[z++] = r;
      }
      if (z) {
        nextStarts.push(filled);
        for (let i = 0; i < z; i++) nextOrder[filled++] = zeros[i];
      }
      if (o) {
        nextStarts.push(filled);
        for (let i = 0; i < o; i++) nextOrder[filled++] = ones[i];
      }
    }
    [order, nextOrder] = [nextOrder, order];
    starts = nextStarts;
  }
  return total;
}

console.log(String(countCuts(data[0], data.slice(1))));
