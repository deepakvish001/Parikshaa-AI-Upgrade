const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// The first and second index after i with a strictly shorter plank, or n.
function shorter(h) {
  const n = h.length;
  const first = new Array(n).fill(n);
  const second = new Array(n).fill(n);
  const one = [], two = [];
  for (let i = 0; i < n; i++) {
    while (two.length && h[two[two.length - 1]] > h[i]) second[two.pop()] = i;
    const moved = [];
    while (one.length && h[one[one.length - 1]] > h[i]) {
      const j = one.pop();
      first[j] = i;
      moved.push(j);
    }
    while (moved.length) two.push(moved.pop());
    one.push(i);
  }
  return [first, second];
}

// height[i] is the height of plank i. Return the largest area.
function biggestPoster(height, spare) {
  const n = height.length;
  const [right1, right2] = shorter(height);
  const [back1, back2] = shorter([...height].reverse());
  let best = 0;
  let last = -1, before = -1;
  for (let i = 0; i < n; i++) {
    if (height[i] < spare) {
      before = last;
      last = i;
    }
    best = Math.max(best, spare * (i - before));
  }
  for (let i = 0; i < n; i++) {
    const left1 = Math.max(n - 1 - back1[n - 1 - i], -1);
    const left2 = Math.max(n - 1 - back2[n - 1 - i], -1);
    let width = right1[i] - left1 - 1;
    if (height[i] <= spare) width = Math.max(right2[i] - left1 - 1, right1[i] - left2 - 1);
    best = Math.max(best, height[i] * width);
  }
  return best;
}

const spare = data[1];
console.log(String(biggestPoster(data.slice(2), spare)));
