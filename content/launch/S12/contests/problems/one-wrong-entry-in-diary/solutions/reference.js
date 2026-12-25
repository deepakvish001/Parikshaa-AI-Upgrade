const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return how many positions of diary can be struck out.
function strikeChoices(diary, record) {
  const m = diary.length, n = record.length;
  const need = new Array(m + 1).fill(n + 1), start = new Array(m + 1).fill(-1);
  need[0] = 0;
  for (let j = 0, k = 0; j < n; j++) if (k < m && record[j] === diary[k]) need[++k] = j + 1;
  start[m] = n;
  for (let j = n - 1, k = m - 1; j >= 0; j--) if (k >= 0 && record[j] === diary[k]) start[k--] = j;
  let total = 0;
  for (let i = 0; i < m; i++) if (need[i] <= start[i + 1]) total++;
  return total;
}

const m = data[0];
console.log(strikeChoices(data.slice(2, 2 + m), data.slice(2 + m)));
