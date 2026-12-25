const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function zArray(s) {
  const len = s.length;
  const z = new Int32Array(len);
  for (let i = 1, left = 0, right = 0; i < len; i++) {
    if (i < right) z[i] = Math.min(right - i, z[i - left]);
    while (i + z[i] < len && s[z[i]] === s[i + z[i]]) z[i]++;
    if (i + z[i] > right) {
      left = i;
      right = i + z[i];
    }
  }
  return z;
}

// returns [count, first position or -1]
function nearMatches(text, word) {
  // TODO: your code here
  return [0, -1];
}

// read the input, solve, print
