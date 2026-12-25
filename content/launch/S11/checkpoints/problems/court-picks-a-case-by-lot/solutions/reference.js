const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// need[i] is the number of hearings of case i+1. Return n expected closing days.
function closingDays(n, need) {
  let top = 0;
  for (const x of need) top = Math.max(top, x);
  const cnt = new Float64Array(top + 1);
  for (const x of need) cnt[x]++;
  const row = new Float64Array(top + 1);
  const total = new Float64Array(top + 1);
  const own = new Float64Array(top + 1);
  for (let a = 1; a <= top; a++) {
    let left = 0;
    let add = 0;
    for (let b = 1; b <= top; b++) {
      left = (row[b] + left + 1) * 0.5;
      row[b] = left;
      add += cnt[b] * left;
    }
    total[a] = add;
    own[a] = row[a];
  }
  return need.map((x) => x + total[x] - own[x]);
}

console.log(closingDays(data[0], data.slice(1)).map((x) => x.toFixed(7)).join(" "));
