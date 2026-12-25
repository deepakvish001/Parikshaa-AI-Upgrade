const words = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function countSplits(p, s) {
  const mod = 1000000007;
  const m = s.length;
  const row = new Array(m + 1).fill(0);
  row[0] = 1;
  for (const c of p) {
    if (c === "*") {
      for (let j = 1; j <= m; j++) row[j] = (row[j] + row[j - 1]) % mod;
    } else {
      for (let j = m; j > 0; j--) row[j] = c === "?" || c === s[j - 1] ? row[j - 1] : 0;
      row[0] = 0;
    }
  }
  return row[m];
}

console.log(countSplits(words[0], words[1]));
