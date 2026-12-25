const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// days[d][i] is "1" if note i was yes on day d. Return the number of independent pairs.
function countFreePairs(n, m, days) {
  const cnt = new Array(m).fill(0);
  for (const day of days) for (let i = 0; i < m; i++) if (day[i] === "1") cnt[i]++;
  let pairs = 0;
  for (let i = 0; i < m; i++) {
    for (let j = i + 1; j < m; j++) {
      let both = 0;
      for (const day of days) if (day[i] === "1" && day[j] === "1") both++;
      if (both * n === cnt[i] * cnt[j]) pairs++;
    }
  }
  return pairs;
}

console.log(countFreePairs(Number(data[0]), Number(data[1]), data.slice(2)));
