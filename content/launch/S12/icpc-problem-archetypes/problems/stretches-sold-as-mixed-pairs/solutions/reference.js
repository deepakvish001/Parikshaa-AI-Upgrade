const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c has the n colours in order. Return the number of sellable stretches.
function countSellable(n, c) {
  const places = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i <= n; i++) places[c[i - 1]].push(i);
  let bad = 0;
  const seen = new Int32Array(2 * n + 6);
  for (let colour = 1; colour <= n; colour++) {
    const blocks = [];
    for (const p of places[colour]) {
      let first = p;
      let size = 1;
      while (blocks.length) {
        const [f, l, s] = blocks[blocks.length - 1];
        if (l + s + 1 < first - size) break;
        blocks.pop();
        first = f;
        size += s;
      }
      blocks.push([first, p, size]);
    }
    for (const [first, last, size] of blocks) {
      const low = Math.max(1, first - size);
      const high = Math.min(n, last + size);
      let at = high - low + 2;
      let top = at;
      let bottom = at;
      let less = 0;
      let other = 0;
      seen[at] = 1;
      for (let i = low; i <= high; i++) {
        if (c[i - 1] === colour) {
          const up = less + seen[at];
          less = other;
          other = up;
          at++;
        } else {
          const down = other - seen[at - 1];
          other = less;
          less = down;
          at--;
        }
        bad += less;
        seen[at]++;
        top = Math.max(top, at);
        bottom = Math.min(bottom, at);
      }
      seen.fill(0, bottom, top + 1);
    }
  }
  return Math.floor(n / 2) * Math.floor((n + 1) / 2) - bad;
}

console.log(String(countSellable(data[0], data.slice(1, 1 + data[0]))));
