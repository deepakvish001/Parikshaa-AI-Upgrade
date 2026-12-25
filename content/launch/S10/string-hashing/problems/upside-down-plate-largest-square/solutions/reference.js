const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const mulmod = (a, b, P) => (((a * (b >>> 16)) % P) * 65536 + a * (b & 65535)) % P;

// Return [k, row, column] of the first hidden block of the largest side.
function upsideSquare(page) {
  const r = page.length;
  const c = page[0].length;
  const side = Math.min(r, c);
  const flipped = page.map((row) => [...row].reverse().join("")).reverse();
  const hashes = [2147483647, 2147483629].map((P) => {
    const across = 500 + Math.floor(Math.random() * (P - 1000));
    const down = 500 + Math.floor(Math.random() * (P - 1000));
    const pa = [1];
    const pd = [1];
    for (let i = 0; i < side; i++) {
      pa.push(mulmod(pa[i], across, P));
      pd.push(mulmod(pd[i], down, P));
    }
    const table = (grid) => {
      const t = [new Array(c + 1).fill(0)];
      for (let i = 0; i < r; i++) {
        const cur = new Array(c + 1).fill(0);
        let run = 0;
        for (let j = 0; j < c; j++) {
          run = (mulmod(run, across, P) + grid[i].charCodeAt(j)) % P;
          cur[j + 1] = (mulmod(t[i][j + 1], down, P) + run) % P;
        }
        t.push(cur);
      }
      return t;
    };
    const tables = [table(page), table(flipped)];
    return (which, i, j, k) => {
      const t = tables[which];
      const plus = (t[i + k][j + k] + mulmod(t[i][j], mulmod(pa[k], pd[k], P), P)) % P;
      const minus = (mulmod(t[i + k][j], pa[k], P) + mulmod(t[i][j + k], pd[k], P)) % P;
      return (plus + P - minus) % P;
    };
  });
  const key = (which, i, j, k) => hashes[0](which, i, j, k) * 2097152 + (hashes[1](which, i, j, k) % 2097152);
  const first = (k) => {
    const seen = new Set();
    for (let i = 0; i + k <= r; i++) for (let j = 0; j + k <= c; j++) seen.add(key(1, i, j, k));
    for (let i = 0; i + k <= r; i++)
      for (let j = 0; j + k <= c; j++) if (seen.has(key(0, i, j, k))) return [i + 1, j + 1];
    return null;
  };
  let lo = 1;
  let hi = side;
  let best = first(1);
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    const spot = first(mid);
    if (spot) {
      lo = mid;
      best = spot;
    } else {
      hi = mid - 1;
    }
  }
  return [lo, best[0], best[1]];
}

console.log(upsideSquare(data.slice(2)).join(" "));
