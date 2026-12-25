const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fitsSlip(text, pattern) {
  const m = pattern.length;
  let prev = new Array(m + 1).fill(false);
  prev[0] = true;
  for (let j = 2; j <= m; j++) prev[j] = pattern[j - 1] === "*" && prev[j - 2];
  for (const letter of text) {
    const cur = new Array(m + 1).fill(false);
    for (let j = 1; j <= m; j++) {
      const sign = pattern[j - 1];
      if (sign === "*") {
        const before = pattern[j - 2];
        cur[j] = cur[j - 2] || (prev[j] && (before === "." || before === letter));
      } else {
        cur[j] = prev[j - 1] && (sign === "." || sign === letter);
      }
    }
    prev = cur;
  }
  return prev[m];
}

console.log(fitsSlip(data[0], data[1]) ? "YES" : "NO");
