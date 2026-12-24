const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function sameRun(a, b) {
  let best = 0;
  let start = 0;
  const row = new Int32Array(b.length + 1);
  for (let i = 1; i <= a.length; i++) {
    for (let j = b.length; j >= 1; j--) {
      row[j] = a[i - 1] === b[j - 1] ? row[j - 1] + 1 : 0;
      if (row[j] > best) {
        best = row[j];
        start = i - row[j] + 1;
      }
    }
  }
  return [best, start];
}

console.log(sameRun(data[0], data[1]).join(" "));
