const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function songAt(n, d, t) {
  let total = 0;
  for (const x of d) total += x;
  let r = (t - 1) % total;
  let i = 0;
  while (r >= d[i]) {
    r -= d[i];
    i++;
  }
  return i + 1;
}

console.log(songAt(data[0], data.slice(2), data[1]));
