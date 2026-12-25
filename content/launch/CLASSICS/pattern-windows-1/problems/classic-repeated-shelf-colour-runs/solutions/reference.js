const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return the runs of length k that occur twice or more, in order of first appearance.
function repeatedRuns(s, k) {
  const value = { R: 0, G: 1, B: 2, Y: 3 };
  const mask = (1 << (2 * k)) - 1;
  const times = new Int32Array(mask + 1);
  const order = [];
  const starts = [];
  let code = 0;
  for (let i = 0; i < s.length; i++) {
    code = ((code << 2) | value[s[i]]) & mask;
    if (i >= k - 1) {
      times[code]++;
      if (times[code] === 1) {
        order.push(code);
        starts.push(i - k + 1);
      }
    }
  }
  const found = [];
  for (let j = 0; j < order.length; j++)
    if (times[order[j]] > 1) found.push(s.slice(starts[j], starts[j] + k));
  return found;
}

const found = repeatedRuns(data[2], Number(data[1]));
console.log([found.length, ...found].join("\n"));
