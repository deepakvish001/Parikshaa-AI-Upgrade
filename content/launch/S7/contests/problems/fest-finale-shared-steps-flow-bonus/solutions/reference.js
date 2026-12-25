const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function bestShow(a, b, d) {
  const m = b.length;
  const none = -1000000000;
  const best = new Int32Array(m + 1);
  const tied = new Int32Array(m + 1).fill(none);
  for (const x of a) {
    let corner = 0;
    let chain = none;
    for (let j = 1; j <= m; j++) {
      const up = best[j];
      const held = tied[j];
      let value = none;
      if (b[j - 1] === x) value = 1 + Math.max(corner, chain + d);
      best[j] = Math.max(up, best[j - 1], value);
      tied[j] = value;
      corner = up;
      chain = held;
    }
  }
  return best[m];
}

console.log(bestShow(data[1], data[2], Number(data[0])));
