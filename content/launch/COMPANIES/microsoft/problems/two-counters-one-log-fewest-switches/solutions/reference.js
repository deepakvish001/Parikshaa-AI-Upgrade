const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestSwitches(a, b, c) {
  const n = a.length;
  const m = b.length;
  const far = c.length + 1;
  const fa = new Int32Array(m + 1).fill(far);
  const fb = new Int32Array(m + 1).fill(far);
  for (let i = 0; i <= n; i++) {
    for (let j = 0; j <= m; j++) {
      if (i === 0 && j === 0) {
        fa[0] = fb[0] = 0;
        continue;
      }
      let x = far;
      let y = far;
      if (i > 0 && a[i - 1] === c[i + j - 1]) x = Math.min(fa[j], fb[j] + 1);
      if (j > 0 && b[j - 1] === c[i + j - 1]) y = Math.min(fb[j - 1], fa[j - 1] + 1);
      fa[j] = x;
      fb[j] = y;
    }
  }
  const best = Math.min(fa[m], fb[m]);
  return best < far ? best : -1;
}

console.log(fewestSwitches(data[0], data[1], data[2]));
