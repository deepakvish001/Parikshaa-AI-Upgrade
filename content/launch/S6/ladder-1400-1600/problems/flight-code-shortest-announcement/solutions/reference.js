const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the total number of letters spoken.
function lettersSpoken(n, codes) {
  codes.sort();
  const share = new Array(n + 1).fill(0);
  for (let i = 1; i < n; i++) {
    const a = codes[i - 1];
    const b = codes[i];
    let k = 0;
    while (k < a.length && k < b.length && a[k] === b[k]) k++;
    share[i] = k;
  }
  let total = 0;
  for (let i = 0; i < n; i++) total += Math.min(codes[i].length, Math.max(share[i], share[i + 1]) + 1);
  return total;
}

console.log(lettersSpoken(Number(data[0]), data.slice(1)));
