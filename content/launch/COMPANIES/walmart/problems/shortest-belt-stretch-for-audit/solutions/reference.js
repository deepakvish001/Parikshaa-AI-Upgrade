const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [length, start] with start from 1, or [-1, 0].
function auditStretch(n, k, m, code) {
  const have = new Int32Array(100001);
  let ready = 0;
  let left = 0;
  let best = -1;
  let at = 0;
  for (let right = 0; right < n; right++) {
    have[code[right]]++;
    if (have[code[right]] === m) ready++;
    while (ready >= k) {
      if (best < 0 || right - left + 1 < best) {
        best = right - left + 1;
        at = left + 1;
      }
      if (have[code[left]] === m) ready--;
      have[code[left]]--;
      left++;
    }
  }
  return [best, at];
}

const n = data[0];
const answer = auditStretch(n, data[1], data[2], data.slice(3, 3 + n));
console.log(answer[0] < 0 ? "-1" : answer.join(" "));
