const s = require("fs").readFileSync(0, "utf8").trim();

function lettersLeft(s) {
  const n = s.length;
  const pi = new Int32Array(n);
  for (let i = 1; i < n; i++) {
    let j = pi[i - 1];
    while (j > 0 && s[i] !== s[j]) j = pi[j - 1];
    if (s[i] === s[j]) j++;
    pi[i] = j;
  }
  let best = n;
  let border = pi[n - 1];
  while (true) {
    const p = n - border;
    best = Math.min(best, p * Math.max(2, Math.ceil(n / p)) - n);
    if (border === 0) break;
    border = pi[border - 1];
  }
  return best;
}

console.log(lettersLeft(s));
