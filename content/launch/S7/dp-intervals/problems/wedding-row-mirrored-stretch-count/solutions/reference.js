const data = require("fs").readFileSync(0, "utf8").trim();

function countMirrored(s) {
  const n = s.length;
  const pal = new Uint8Array(n + 1);
  let total = 0;
  for (let j = 0; j < n; j++) {
    for (let i = 0; i < j; i++) {
      pal[i] = s[i] === s[j] && (j - i < 3 || pal[i + 1]) ? 1 : 0;
      total += pal[i];
    }
    pal[j] = 1;
  }
  return total;
}

console.log(countMirrored(data));
