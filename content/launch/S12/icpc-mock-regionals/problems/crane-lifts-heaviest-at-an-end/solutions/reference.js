const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Count the cuts of a into safe groups, modulo 1000000007.
function countPlans(n, a) {
  const mod = 1000000007;
  const prefix = new Array(n + 1).fill(0);
  prefix[0] = 1;
  const stack = [];
  let way = 1;
  for (let r = 1; r <= n; r++) {
    const x = a[r - 1];
    while (stack.length && stack[stack.length - 1].value < x) stack.pop();
    let total = way, same = way, heavier = 0;
    if (stack.length) {
      const top = stack[stack.length - 1];
      total = (top.total + way) % mod;
      if (top.value === x) {
        same = (top.group + way) % mod;
        heavier = top.before;
      } else {
        heavier = top.index;
      }
    }
    stack.push({ value: x, index: r, total, group: same, before: heavier });
    const ends = prefix[r - 1] - (heavier ? prefix[heavier - 1] : 0);
    way = (((ends + total - same) % mod) + mod) % mod;
    prefix[r] = (prefix[r - 1] + way) % mod;
  }
  return way;
}

console.log(countPlans(data[0], data.slice(1)));
