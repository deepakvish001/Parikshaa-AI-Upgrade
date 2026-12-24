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
  const n = text.length, m = word.length;
  const flip = (s) => s.split("").reverse().join("");
  const ahead = zArray(word + "#" + text);
  const behind = zArray(flip(word) + "#" + flip(text));
  let found = 0, first = -1;
  for (let i = 0; i + m <= n; i++) {
    if (ahead[m + 1 + i] + behind[m + 1 + n - m - i] >= m - 1) {
      found++;
      if (first < 0) first = i + 1;
    }
  }
  return [found, first];
}

console.log(nearMatches(data[0], data[1]).join(" "));
