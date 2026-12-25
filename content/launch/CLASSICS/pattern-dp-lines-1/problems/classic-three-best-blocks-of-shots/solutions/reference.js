const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the three first shots, numbered from 1.
function bestThreeBlocks(scores, k) {
  const blocks = scores.length - k + 1;
  const window = new Array(blocks);
  let running = 0;
  for (let i = 0; i < k; i++) running += scores[i];
  window[0] = running;
  for (let i = 1; i < blocks; i++) {
    running += scores[i + k - 1] - scores[i - 1];
    window[i] = running;
  }
  const left = new Int32Array(blocks);
  const right = new Int32Array(blocks);
  for (let i = 1; i < blocks; i++) left[i] = window[i] > window[left[i - 1]] ? i : left[i - 1];
  right[blocks - 1] = blocks - 1;
  for (let i = blocks - 2; i >= 0; i--) right[i] = window[i] >= window[right[i + 1]] ? i : right[i + 1];
  let best = 0;
  let answer = [1, 1, 1];
  for (let mid = k; mid < blocks - k; mid++) {
    const first = left[mid - k];
    const last = right[mid + k];
    const total = window[first] + window[mid] + window[last];
    if (total > best) {
      best = total;
      answer = [first + 1, mid + 1, last + 1];
    }
  }
  return answer;
}

console.log(bestThreeBlocks(data.slice(2), data[1]).join(" "));
