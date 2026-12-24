const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [start, length], or [0, 0].
function noisyStretch(apps, k) {
  const seen = new Int32Array(100001);
  let noisy = 0;
  let left = 0;
  let start = 0;
  let length = 0;
  for (let right = 0; right < apps.length; right++) {
    const app = apps[right];
    seen[app]++;
    if (seen[app] === 2) noisy++;
    while (noisy >= k) {
      if (length === 0 || right - left + 1 < length) {
        start = left + 1;
        length = right - left + 1;
      }
      const gone = apps[left];
      if (seen[gone] === 2) noisy--;
      seen[gone]--;
      left++;
    }
  }
  return [start, length];
}

console.log(noisyStretch(data.slice(2), data[1]).join(" "));
