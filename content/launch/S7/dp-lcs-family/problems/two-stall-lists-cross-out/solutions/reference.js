const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function crossOuts(a, b) {
  let prev = new Int32Array(b.length + 1);
  let cur = new Int32Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      if (a[i - 1] === b[j - 1]) cur[j] = prev[j - 1] + 1;
      else cur[j] = Math.max(prev[j], cur[j - 1]);
    }
    [prev, cur] = [cur, prev];
  }
  return a.length + b.length - 2 * prev[b.length];
}

console.log(crossOuts(data[0], data[1]));
