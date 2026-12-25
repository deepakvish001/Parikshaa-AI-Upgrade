const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

function longestStretch(log, m, k) {
  const n = log.length;
  const runEnd = new Int32Array(n);
  for (let i = n - 1; i >= 0; i--) {
    if (log[i] === "1") runEnd[i] = i + 1 < n && log[i + 1] === "1" ? runEnd[i + 1] : i;
  }
  let left = 0;
  let visits = 0;
  let runStart = 0;
  let best = 0;
  for (let right = 0; right < n; right++) {
    if (log[right] === "1") {
      if (right === 0 || log[right - 1] !== "1") runStart = right;
      if ((right - Math.max(runStart, left)) % m === 0) visits++;
    }
    while (visits > k) {
      if (log[left] === "1" && (Math.min(runEnd[left], right) - left) % m === 0) visits--;
      left++;
    }
    best = Math.max(best, right - left + 1);
  }
  return best;
}

console.log(longestStretch(data[2], Number(data[0]), Number(data[1])));
