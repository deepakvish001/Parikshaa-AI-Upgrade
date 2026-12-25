const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the number of runs whose XOR equals their largest number.
function countRuns(n, a) {
  const first = new Int32Array(n);
  const last = new Int32Array(n).fill(n);
  const stack = [];
  for (let i = 0; i < n; i++) {
    while (stack.length && a[stack[stack.length - 1]] < a[i]) last[stack.pop()] = i;
    first[i] = stack.length ? stack[stack.length - 1] : -1;
    stack.push(i);
  }
  const prefix = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] ^ a[i];
  const base = n + 1;
  const keys = new Float64Array(n + 1);
  for (let i = 0; i <= n; i++) keys[i] = prefix[i] * base + i;
  keys.sort();
  const below = (wanted) => {
    let low = 0;
    let high = keys.length;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (keys[mid] < wanted) low = mid + 1;
      else high = mid;
    }
    return low;
  };
  let total = 0;
  for (let i = 0; i < n; i++) {
    const left = first[i];
    const right = last[i];
    if (i - left <= right - i) {
      for (let start = left + 1; start <= i; start++) {
        const value = prefix[start] ^ a[i];
        total += below(value * base + right + 1) - below(value * base + i + 1);
      }
    } else {
      for (let end = i + 1; end <= right; end++) {
        const value = prefix[end] ^ a[i];
        total += below(value * base + i + 1) - below(value * base + left + 1);
      }
    }
  }
  return total;
}

console.log(String(countRuns(data[0], data.slice(1))));
