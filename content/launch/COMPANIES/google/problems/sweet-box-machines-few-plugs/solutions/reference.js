const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// machines[i] = [t, b, r]. Return the smallest number of minutes.
function minMinutes(k, total, machines) {
  const counts = new Float64Array(machines.length);
  let low = 0;
  let high = total * machines[0][0] + Math.floor(total / machines[0][1]) * machines[0][2];
  while (low < high) {
    const mid = Math.floor((low + high) / 2);
    for (let i = 0; i < machines.length; i++) {
      const [t, b, r] = machines[i];
      const round = b * t + r;
      const left = mid % round;
      const boxes = ((mid - left) / round) * b + Math.min(b, Math.floor(left / t));
      counts[i] = Math.min(total, boxes);
    }
    counts.sort();
    let got = 0;
    for (let i = counts.length - 1; i >= counts.length - k; i--) got += counts[i];
    if (got >= total) high = mid;
    else low = mid + 1;
  }
  return low;
}

const [n, k, total] = data;
const machines = [];
for (let i = 0; i < n; i++) machines.push([data[3 + 3 * i], data[4 + 3 * i], data[5 + 3 * i]]);
console.log(String(minMinutes(k, total, machines)));
