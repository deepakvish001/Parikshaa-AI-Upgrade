const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// colour[i] is the colour of frame i (index 0 unused). Return the counts.
function matchingJoins(colour, cuts) {
  const n = colour.length - 1;
  const col = [...colour, 0];
  const left = new Int32Array(n + 2);
  const right = new Int32Array(n + 2);
  for (let i = 0; i < n + 2; i++) {
    left[i] = i - 1;
    right[i] = i + 1;
  }
  let same = 0;
  for (let i = 1; i < n; i++) if (col[i] === col[i + 1]) same++;
  return cuts.map((x) => {
    const a = left[x];
    const b = right[x];
    if (col[a] === col[x]) same--;
    if (col[x] === col[b]) same--;
    if (a > 0 && b <= n && col[a] === col[b]) same++;
    right[a] = b;
    left[b] = a;
    return same;
  });
}

const n = data[0];
console.log(matchingJoins([0, ...data.slice(2, 2 + n)], data.slice(2 + n)).join(" "));
