const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h holds the heights from left to right. Return the pole numbers (from 1), 0 for none.
function wirePoles(h, d) {
  const answer = [];
  const stack = [];
  for (let i = 0; i < h.length; i++) {
    const need = h[i] + d;
    let low = 0;
    let high = stack.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (h[stack[mid]] >= need) low = mid + 1;
      else high = mid;
    }
    answer.push(low > 0 ? stack[low - 1] + 1 : 0);
    while (stack.length && h[stack[stack.length - 1]] <= h[i]) stack.pop();
    stack.push(i);
  }
  return answer;
}

const d = data[1];
console.log(wirePoles(data.slice(2), d).join(" "));
