const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// Return [least time, block length]; block length 0 means the button is not used.
function fewestPresses(s, c) {
  const n = s.length;
  const z = new Int32Array(n);
  for (let i = 1, left = 0, right = 0; i < n; i++) {
    let k = i < right ? Math.min(right - i, z[i - left]) : 0;
    while (i + k < n && s[k] === s[i + k]) k++;
    z[i] = k;
    if (i + k > right) {
      left = i;
      right = i + k;
    }
  }
  let saved = 0;
  let block = 0;
  for (let size = 1; size < n; size++) {
    const gain = (size - c) * Math.floor(z[size] / size);
    if (gain > saved) {
      saved = gain;
      block = size;
    }
  }
  return [n - saved, block];
}

console.log(fewestPresses(data[2], Number(data[1])).join(" "));
