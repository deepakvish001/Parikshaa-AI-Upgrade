const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[i] and right[i] are the next stations of station i, 0 for none. Return the number of close pairs.
function leafPairs(n, d, left, right) {
  const far = new Int32Array((n + 1) * d);
  let pairs = 0;
  for (let node = n; node >= 1; node--) {
    if (!left[node] && !right[node]) {
      far[node * d] = 1;
      continue;
    }
    const one = left[node] * d;
    const two = right[node] * d;
    for (let k = 0; k + 1 < d; k++) far[node * d + k + 1] = far[one + k] + far[two + k];
    for (let a = 0; a + 1 < d; a++)
      for (let b = 0; a + b + 2 <= d; b++) pairs += far[one + a] * far[two + b];
  }
  return pairs;
}

const n = data[0];
const d = data[1];
const left = [0];
const right = [0];
for (let i = 0; i < n; i++) {
  left.push(data[2 + 2 * i]);
  right.push(data[3 + 2 * i]);
}
console.log(String(leafPairs(n, d, left, right)));
