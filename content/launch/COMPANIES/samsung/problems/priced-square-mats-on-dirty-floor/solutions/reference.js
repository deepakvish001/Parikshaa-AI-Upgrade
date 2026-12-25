const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function cheapestMats(floor, price) {
  const n = floor.length, FAR = 1e12;
  const memo = new Map();
  function go(pos, depth) {
    if (pos === n * n) return 0;
    const key = depth * 64 + pos;
    const known = memo.get(key);
    if (known !== undefined) return known;
    const r = Math.floor(pos / n), c = pos % n;
    let best = FAR;
    if ((depth >> (2 * c)) & 3) {
      best = go(pos + 1, depth - (1 << (2 * c)));
    } else {
      if (floor[r][c] !== "x") best = go(pos + 1, depth);
      for (let k = 1; k <= 3; k++) {
        const e = c + k - 1;
        if (r + k > n || e >= n || (depth >> (2 * e)) & 3) break;
        let pillar = false;
        for (let i = r; i < r + k; i++)
          for (let j = c; j <= e; j++) if (floor[i][j] === "#") pillar = true;
        if (pillar) break;
        if (!price[k - 1]) continue;
        let add = (k - 1) << (2 * c);
        for (let j = c + 1; j <= e; j++) add += k << (2 * j);
        best = Math.min(best, price[k - 1] + go(pos + 1, depth + add));
      }
    }
    memo.set(key, best);
    return best;
  }
  const answer = go(0, 0);
  return answer >= FAR ? -1 : answer;
}

const n = Number(data[0]);
console.log(cheapestMats(data.slice(4, 4 + n), data.slice(1, 4).map(Number)));
