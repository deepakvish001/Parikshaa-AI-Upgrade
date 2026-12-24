const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function shelfCost(s, t, p, q, w) {
  const m = t.length;
  let older = [];
  let last = [];
  for (let j = 0; j <= m; j++) last.push(j * p);
  for (let i = 1; i <= s.length; i++) {
    const row = [i * q];
    for (let j = 1; j <= m; j++) {
      let best = Math.min(last[j] + q, row[j - 1] + p);
      if (s[i - 1] === t[j - 1]) best = Math.min(best, last[j - 1]);
      if (i > 1 && j > 1 && s[i - 1] === t[j - 2] && s[i - 2] === t[j - 1]) best = Math.min(best, older[j - 2] + w);
      row.push(best);
    }
    older = last;
    last = row;
  }
  return last[m];
}

console.log(shelfCost(data[0], data[1], Number(data[2]), Number(data[3]), Number(data[4])));
