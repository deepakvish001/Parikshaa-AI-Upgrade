const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// reef holds the rows. Return the most pearls, or -1.
function mostPearls(reef, t) {
  const rows = reef.length, cols = reef[0].length;
  const used = reef.map(() => new Array(cols).fill(false));
  let best = -1;
  function swim(i, j, left, got) {
    got += Number(reef[i][j]);
    if (i === rows - 1 && j === cols - 1) {
      best = Math.max(best, got);
      return;
    }
    used[i][j] = true;
    for (const [a, b] of [[i, j + 1], [i + 1, j], [i, j - 1], [i - 1, j]]) {
      if (a < 0 || a >= rows || b < 0 || b >= cols || used[a][b] || reef[a][b] === "#") continue;
      if (rows - 1 - a + cols - 1 - b <= left - 1) swim(a, b, left - 1, got);
    }
    used[i][j] = false;
  }
  if (rows - 1 + cols - 1 <= t) swim(0, 0, t, 0);
  return best;
}

console.log(mostPearls(data.slice(3), Number(data[2])));
