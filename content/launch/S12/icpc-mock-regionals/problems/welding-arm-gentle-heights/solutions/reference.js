const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the smallest sum of |b_i - a_i| with -D <= b_{i+1} - b_i <= U.
function leastError(a, U, D) {
  const push = (h, v) => {
    let i = h.length;
    h.push(v);
    while (i > 0 && h[(i - 1) >> 1] > v) {
      h[i] = h[(i - 1) >> 1];
      i = (i - 1) >> 1;
    }
    h[i] = v;
  };
  const pop = (h) => {
    const top = h[0];
    const v = h.pop();
    if (h.length) {
      let i = 0;
      while (2 * i + 1 < h.length) {
        let c = 2 * i + 1;
        if (c + 1 < h.length && h[c + 1] < h[c]) c++;
        if (h[c] >= v) break;
        h[i] = h[c];
        i = c;
      }
      h[i] = v;
    }
    return top;
  };
  const low = [-a[0]];
  const high = [a[0]];
  let shiftLow = 0;
  let shiftHigh = 0;
  let error = 0;
  for (let i = 1; i < a.length; i++) {
    const x = a[i];
    shiftLow -= D;
    shiftHigh += U;
    const left = -low[0] + shiftLow;
    const right = high[0] + shiftHigh;
    if (x < left) {
      error += left - x;
      push(low, -(x - shiftLow));
      push(low, -(x - shiftLow));
      const moved = -pop(low) + shiftLow;
      push(high, moved - shiftHigh);
    } else if (x > right) {
      error += x - right;
      push(high, x - shiftHigh);
      push(high, x - shiftHigh);
      const moved = pop(high) + shiftHigh;
      push(low, -(moved - shiftLow));
    } else {
      push(low, -(x - shiftLow));
      push(high, x - shiftHigh);
    }
  }
  return error;
}

console.log(String(leastError(data.slice(3), data[1], data[2])));
