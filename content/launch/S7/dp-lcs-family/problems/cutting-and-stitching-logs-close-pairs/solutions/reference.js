const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function closePairs(a, b, d) {
  const n = a.length;
  const width = 2 * d + 1;
  let prev = new Int32Array(width + 1);
  let cur = new Int32Array(width + 1);
  for (let i = 1; i <= n; i++) {
    let left = prev[0];
    for (let k = 0; k < width; k++) {
      const j = i - d + k;
      left = Math.max(left, prev[k + 1]);
      if (j > 0 && j <= n && b[j - 1] === a[i - 1]) left = Math.max(left, prev[k] + 1);
      cur[k] = left;
    }
    cur[width] = left;
    [prev, cur] = [cur, prev];
  }
  return prev[d];
}

console.log(closePairs(data[0], data[1], Number(data[2])));
