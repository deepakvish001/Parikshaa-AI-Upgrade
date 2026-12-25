const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function queueWays(a, b, c, m) {
  const row = new Array(b + 1).fill(0);
  for (let i = 0; i <= a; i++) {
    let left = 0;
    for (let j = 0; j <= b; j++) {
      const box = c + i - j;
      let value = 0;
      if (box >= 0 && box <= m) value = i === 0 && j === 0 ? 1 : (row[j] + left) % 1000000007;
      row[j] = left = value;
    }
  }
  return row[b];
}

console.log(queueWays(data[0], data[1], data[2], data[3]));
