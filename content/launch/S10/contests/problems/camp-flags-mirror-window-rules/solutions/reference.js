const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function fewestRepaints(s, k) {
  const n = s.length;
  let even = false, odd = false, full = false;
  for (const x of k) {
    if (x === n) full = true;
    else if (x % 2 === 0) even = true;
    else if (x >= 3) odd = true;
  }
  const groups = new Int32Array(n * 26);
  for (let i = 0; i < n; i++) {
    let key;
    if (even || (odd && full && n % 2 === 0)) key = 0;
    else if (odd) key = i % 2;
    else if (full) key = Math.min(i, n - 1 - i);
    else key = i;
    groups[key * 26 + s.charCodeAt(i) - 97]++;
  }
  let answer = 0;
  for (let g = 0; g < n; g++) {
    let total = 0, most = 0;
    for (let c = 0; c < 26; c++) {
      const v = groups[g * 26 + c];
      total += v;
      if (v > most) most = v;
    }
    answer += total - most;
  }
  return answer;
}

console.log(fewestRepaints(data[2], data.slice(3).map(Number)));
