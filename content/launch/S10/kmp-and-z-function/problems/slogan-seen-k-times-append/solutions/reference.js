const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the fewest letters to append to t so that p appears at least k times.
function lettersToAdd(t, p, k) {
  const m = p.length;
  const pi = new Int32Array(m);
  for (let i = 1; i < m; i++) {
    let j = pi[i - 1];
    while (j && p[i] !== p[j]) j = pi[j - 1];
    pi[i] = j + (p[i] === p[j] ? 1 : 0);
  }
  let matched = 0;
  let seen = 0;
  for (const letter of t) {
    while (matched && letter !== p[matched]) matched = pi[matched - 1];
    if (letter === p[matched]) matched++;
    if (matched === m) {
      seen++;
      matched = pi[m - 1];
    }
  }
  if (seen >= k) return 0;
  return (m - matched) + (k - seen - 1) * (m - pi[m - 1]);
}

console.log(String(lettersToAdd(data[1], data[2], Number(data[0]))));
