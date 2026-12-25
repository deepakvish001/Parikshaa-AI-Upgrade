const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return true if the sorted tokens split into rows of 3 or more.
function canSplit(n, tokens) {
  const top = tokens[n - 1] + 4;
  const left = new Int32Array(top);
  const need = new Int32Array(top);
  for (const x of tokens) left[x]++;
  for (const x of tokens) {
    if (left[x] === 0) continue;
    left[x]--;
    if (need[x] > 0) {
      need[x]--;
      need[x + 1]++;
    } else if (left[x + 1] > 0 && left[x + 2] > 0) {
      left[x + 1]--;
      left[x + 2]--;
      need[x + 3]++;
    } else {
      return false;
    }
  }
  return true;
}

console.log(canSplit(data[0], data.slice(1)) ? "YES" : "NO");
