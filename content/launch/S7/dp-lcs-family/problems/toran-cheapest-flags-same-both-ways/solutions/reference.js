const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function cheapestMirror(price, s) {
  const n = s.length;
  const row = new Int32Array(n);
  for (let i = n - 2; i >= 0; i--) {
    let inner = 0;
    for (let j = i + 1; j < n; j++) {
      const keep = row[j];
      if (s[i] === s[j]) row[j] = inner;
      else row[j] = Math.min(keep + price[s.charCodeAt(i) - 97], row[j - 1] + price[s.charCodeAt(j) - 97]);
      inner = keep;
    }
  }
  return row[n - 1];
}

console.log(cheapestMirror(data.slice(0, 26).map(Number), data[26]));
