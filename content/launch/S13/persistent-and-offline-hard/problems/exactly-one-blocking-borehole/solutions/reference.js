const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// d[i] is the depth of the i-th borehole from the west. Return the number of pairs.
function countPairs(d) {
  let total = 0;
  // how many boreholes of the stack are shallower than depth
  const below = (stack, depth) => {
    let lo = 0;
    let hi = stack.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (d[stack[mid]] < depth) lo = mid + 1;
      else hi = mid;
    }
    return lo;
  };
  // line: the places lo..hi-1 from the shallowest to the deepest
  const solve = (lo, hi, line) => {
    if (hi - lo < 3) return;
    const mid = (lo + hi) >> 1;
    solve(lo, mid, line.filter((i) => i < mid));
    solve(mid, hi, line.filter((i) => i >= mid));
    // free, once: the west boreholes with 0 and with 1 west blocker so far
    // near, after: the east ones that the next east borehole may see with 0 and with 1 borehole between
    const free = [];
    const once = [];
    const near = [];
    const after = [];
    for (const i of line) {
      if (i < mid) {
        while (once.length && once[once.length - 1] < i) once.pop();
        let cut = free.length;
        while (cut && free[cut - 1] < i) cut--;
        for (let s = cut; s < free.length; s++) once.push(free[s]);
        free.length = cut;
        free.push(i);
      } else {
        while (after.length && after[after.length - 1] > i) after.pop();
        let cut = near.length;
        while (cut && near[cut - 1] > i) cut--;
        const first = cut ? d[near[cut - 1]] : 0;
        let second = cut > 1 ? d[near[cut - 2]] : 0;
        if (after.length) second = Math.max(second, d[after[after.length - 1]]);
        total += below(free, first) - below(free, second);
        total += once.length - below(once, first);
        for (let s = cut; s < near.length; s++) after.push(near[s]);
        near.length = cut;
        near.push(i);
      }
    }
  };
  solve(0, d.length, d.map((_, i) => i).sort((i, j) => d[i] - d[j]));
  return total;
}

console.log(countPairs(data.slice(1)));
