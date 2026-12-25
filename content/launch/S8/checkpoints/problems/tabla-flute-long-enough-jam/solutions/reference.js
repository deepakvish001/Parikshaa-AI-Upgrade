const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// meera[i] and irfan[j] are [s, e]. Return [jams, minutes].
function jamTime(meera, irfan, need) {
  let i = 0, j = 0, jams = 0, total = 0;
  while (i < meera.length && j < irfan.length) {
    const common = Math.min(meera[i][1], irfan[j][1]) - Math.max(meera[i][0], irfan[j][0]);
    if (common >= need) {
      jams++;
      total += common;
    }
    if (meera[i][1] < irfan[j][1]) i++;
    else j++;
  }
  return [jams, total];
}

const [n, m, need] = data;
const pairs = [];
for (let k = 3; k < data.length; k += 2) pairs.push([data[k], data[k + 1]]);
console.log(jamTime(pairs.slice(0, n), pairs.slice(n, n + m), need).join(" "));
