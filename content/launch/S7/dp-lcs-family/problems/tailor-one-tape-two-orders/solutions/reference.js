const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function oneTape(a, b) {
  const n = a.length;
  const m = b.length;
  const need = Array.from({ length: n + 1 }, () => new Int32Array(m + 1));
  for (let j = 0; j <= m; j++) need[n][j] = m - j;
  for (let i = n - 1; i >= 0; i--) {
    need[i][m] = n - i;
    for (let j = m - 1; j >= 0; j--) {
      if (a[i] === b[j]) need[i][j] = need[i + 1][j + 1] + 1;
      else need[i][j] = Math.min(need[i + 1][j], need[i][j + 1]) + 1;
    }
  }
  let tape = "";
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    let letter = b[j];
    if (a[i] === b[j]) letter = a[i];
    else if (need[i + 1][j] < need[i][j + 1] || (need[i + 1][j] === need[i][j + 1] && a[i] < b[j])) letter = a[i];
    tape += letter;
    if (a[i] === letter) {
      i++;
      if (b[j] === letter) j++;
    } else {
      j++;
    }
  }
  return tape + a.slice(i) + b.slice(j);
}

console.log(oneTape(data[0], data[1]));
