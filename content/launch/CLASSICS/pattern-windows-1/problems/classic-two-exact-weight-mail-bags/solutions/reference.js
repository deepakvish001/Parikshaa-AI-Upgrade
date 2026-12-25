const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest total length of two blocks of sum t with no common parcel, or -1.
function twoBags(w, t) {
  const n = w.length;
  const none = n + 1;
  const best = new Int32Array(n);
  let left = 0;
  let total = 0;
  let answer = none * 2;
  let shortest = none;
  for (let right = 0; right < n; right++) {
    total += w[right];
    while (total > t) total -= w[left++];
    if (total === t) {
      const length = right - left + 1;
      if (left > 0) answer = Math.min(answer, length + best[left - 1]);
      shortest = Math.min(shortest, length);
    }
    best[right] = shortest;
  }
  return answer <= n ? answer : -1;
}

console.log(twoBags(data.slice(2), data[1]));
