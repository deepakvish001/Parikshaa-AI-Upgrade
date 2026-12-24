const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestShared(a, b) {
  const m = b.length;
  let prev = Array.from({ length: m + 1 }, () => [0, 0, 0, 0, 0]);
  let cur = Array.from({ length: m + 1 }, () => [0, 0, 0, 0, 0]);
  for (const x of a) {
    const g = x.charCodeAt(0) - 65;
    for (let j = 1; j <= m; j++) {
      for (let c = 0; c < 5; c++) cur[j][c] = Math.max(prev[j][c], cur[j - 1][c]);
      if (x === b[j - 1]) {
        let old = 0;
        for (let c = 0; c < 5; c++)
          if (c !== g) old = Math.max(old, prev[j - 1][c]);
        cur[j][g] = Math.max(cur[j][g], old + 1);
      }
    }
    [prev, cur] = [cur, prev];
  }
  return Math.max(...prev[m]);
}

console.log(longestShared(data[0], data[1]));
