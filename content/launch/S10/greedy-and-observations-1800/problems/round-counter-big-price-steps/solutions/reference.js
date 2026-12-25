const d = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function bigSteps(D, p) {
  const a = Float64Array.from(p).sort();
  const n = a.length;
  let most = 0;
  let left = 0;
  for (let right = 0; right < n; right++) {
    while (a[right] - a[left] >= D) left++;
    most = Math.max(most, right - left + 1);
  }
  const order = [];
  for (let r = 0; r < most; r++) {
    for (let i = r; i < n; i += most) order.push(a[i]);
  }
  return [n - most, order];
}

const [jumps, order] = bigSteps(d[1], d.slice(2));
console.log(String(jumps));
console.log(order.join(" "));
