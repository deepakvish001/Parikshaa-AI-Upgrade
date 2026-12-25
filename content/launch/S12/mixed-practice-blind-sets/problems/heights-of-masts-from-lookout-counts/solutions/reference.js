const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// v[0..n-1] are the reports from left to right. Return n heights, or [] if impossible.
function mastHeights(n, v) {
  if (v[n - 1] !== 0) return [];
  for (let i = 0; i + 1 < n; i++) if (v[i] < 1 || v[i] > v[i + 1] + 1) return [];
  const height = new Array(n).fill(1);
  const pile = [];
  const raise = (low) => {
    if (pile.length) {
      const top = pile[pile.length - 1];
      height[top] = Math.max(height[top], low + 1);
    }
  };
  for (let i = n - 1; i > 0; i--) {
    let hidden = pile.length + 1 - v[i - 1];
    while (hidden-- > 0) {
      const low = height[pile.pop()];
      height[i] = Math.max(height[i], low);
      raise(low);
    }
    pile.push(i);
  }
  while (pile.length) raise(height[pile.pop()]);
  return height;
}

const answer = mastHeights(data[0], data.slice(1));
console.log(answer.length ? answer.join(" ") : "-1");
