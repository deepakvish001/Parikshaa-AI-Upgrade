const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the 1-based number of the closest strictly taller board for every board, or -1.
function closestTaller(heights) {
  const n = heights.length;
  const left = new Int32Array(n), answer = new Array(n).fill(-1), stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && heights[stack[stack.length - 1]] <= heights[i]) stack.pop();
    left[i] = stack.length ? stack[stack.length - 1] : -1;
    stack.push(i);
  }
  stack.length = 0;
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && heights[stack[stack.length - 1]] <= heights[i]) stack.pop();
    const right = stack.length ? stack[stack.length - 1] : -1;
    if (left[i] >= 0 && (right < 0 || i - left[i] <= right - i)) answer[i] = left[i] + 1;
    else if (right >= 0) answer[i] = right + 1;
    stack.push(i);
  }
  return answer;
}

console.log(closestTaller(data.slice(1)).join(" "));
