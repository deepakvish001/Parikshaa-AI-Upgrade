const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fits(p, s) {
  const n = s.length;
  const row = new Uint8Array(n + 1);
  row[0] = 1;
  for (const c of p) {
    if (c === "*") {
      for (let j = 1; j <= n; j++) row[j] |= row[j - 1];
    } else {
      for (let j = n; j > 0; j--) row[j] = row[j - 1] && (c === "?" || c === s[j - 1]) ? 1 : 0;
      row[0] = 0;
    }
  }
  return row[n];
}
function countFits(p, labels) {
  let total = 0;
  for (const label of labels) total += fits(p, label);
  return total;
}

console.log(countFits(data[0], data.slice(2)));
