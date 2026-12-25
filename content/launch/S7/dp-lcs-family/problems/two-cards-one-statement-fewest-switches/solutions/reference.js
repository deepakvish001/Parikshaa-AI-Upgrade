const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestSwitches(a, b, c) {
  const n = a.length;
  const m = b.length;
  const big = 1000000000;
  const fa = new Int32Array(m + 1).fill(big);
  const fb = new Int32Array(m + 1).fill(big);
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      if (i === 0 && j === 0) continue;
      const z = c[i + j - 1];
      let na = big;
      let nb = big;
      if (i && a[i - 1] === z) na = i === 1 && j === 0 ? 0 : Math.min(fa[j], fb[j] + 1);
      if (j && b[j - 1] === z) nb = i === 0 && j === 1 ? 0 : Math.min(fb[j - 1], fa[j - 1] + 1);
      fa[j] = na;
      fb[j] = nb;
    }
  }
  const best = Math.min(fa[m], fb[m]);
  return best < big ? best : -1;
}

console.log(fewestSwitches(data[0], data[1], data[2]));
