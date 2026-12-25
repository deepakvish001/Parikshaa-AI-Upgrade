const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the sum of the x smallest delays of every stretch of m trains.
function smallestSums(delays, m, x) {
  // a min-heap of numbers; one number is a train: delay * 65536 + place
  const push = (h, v) => {
    let at = h.length;
    h.push(v);
    while (at > 0 && h[(at - 1) >> 1] > v) {
      h[at] = h[(at - 1) >> 1];
      at = (at - 1) >> 1;
    }
    h[at] = v;
  };
  const pop = (h) => {
    const top = h[0];
    const moving = h.pop();
    let at = 0;
    while (2 * at + 1 < h.length) {
      let child = 2 * at + 1;
      if (child + 1 < h.length && h[child + 1] < h[child]) child++;
      if (h[child] >= moving) break;
      h[at] = h[child];
      at = child;
    }
    if (h.length) h[at] = moving;
    return top;
  };
  const low = []; // negated numbers, so its top is the largest train
  const high = [];
  const chosen = new Array(delays.length).fill(false);
  let count = 0;
  let total = 0;
  const answer = [];
  for (let i = 0; i < delays.length; i++) {
    const left = i - m;
    if (left >= 0 && chosen[left]) {
      count--;
      total -= delays[left];
    }
    while (low.length && -low[0] % 65536 <= left) pop(low);
    const now = delays[i] * 65536 + i;
    if (low.length && now < -low[0]) {
      push(low, -now);
      chosen[i] = true;
      count++;
      total += delays[i];
    } else {
      push(high, now);
    }
    while (count > x) {
      while (-low[0] % 65536 <= left) pop(low);
      const t = -pop(low);
      chosen[t % 65536] = false;
      count--;
      total -= Math.floor(t / 65536);
      push(high, t);
    }
    while (count < x && high.length) {
      const t = pop(high);
      if (t % 65536 <= left) continue;
      push(low, -t);
      chosen[t % 65536] = true;
      count++;
      total += Math.floor(t / 65536);
    }
    if (i >= m - 1) answer.push(total);
  }
  return answer;
}

console.log(smallestSums(data.slice(3), data[1], data[2]).join(" "));
