const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// a[0..n-1] are the sales. Return the most days that can be picked.
function longestRise(n, d, a) {
  const values = Float64Array.from([...a, ...a.map((v) => v + d)]).sort();
  let size = 0;
  for (const v of values) if (size === 0 || values[size - 1] !== v) values[size++] = v;
  const rank = (v) => {
    let low = 0, high = size;
    while (low < high) {
      const mid = (low + high) >> 1;
      if (values[mid] < v) low = mid + 1;
      else high = mid;
    }
    return low + 1;
  };
  const below = (t, i) => {
    let best = 0;
    for (i--; i > 0; i &= i - 1) best = Math.max(best, t[i]);
    return best;
  };
  const put = (t, i, length) => {
    for (; i <= size; i += i & -i) t[i] = Math.max(t[i], length);
  };
  const before = new Int32Array(size + 1), inside = new Int32Array(size + 1), after = new Int32Array(size + 1);
  let answer = 0;
  for (const value of a) {
    const low = rank(value), high = rank(value + d);
    const first = below(before, low) + 1;
    const second = Math.max(below(before, high), below(inside, high)) + 1;
    const third = Math.max(below(inside, low), below(after, low)) + 1;
    put(before, low, first);
    put(inside, high, second);
    put(after, low, third);
    answer = Math.max(answer, first, second, third);
  }
  return answer;
}

console.log(longestRise(data[0], data[1], data.slice(2)));
