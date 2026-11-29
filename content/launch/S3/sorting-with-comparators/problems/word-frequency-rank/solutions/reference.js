const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);
const n = Number(data[0]);
// Plain lowercase words: the default sort (by UTF-16 code units) is dictionary order here.
const words = data.slice(1, 1 + n).sort();
const pairs = [];
for (let k = 0; k < n; ) {
  let j = k;
  while (j < n && words[j] === words[k]) j++;
  pairs.push([words[k], j - k]);
  k = j;
}
pairs.sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : 0));
process.stdout.write(pairs.map((p) => p[0] + " " + p[1]).join("\n") + "\n");
