const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// arrive[i] and need[i] describe traveller i. Return the sum modulo 1000000007.
function finishSum(arrive, need) {
  const M = 1000000007;
  const stack = [];
  const mod = (x) => ((x % M) + M) % M;
  let done = 0, bestSum = 0, total = 0;
  for (let r = 0; r < arrive.length; r++) {
    const value = arrive[r] - done;
    done += need[r];
    let width = 1;
    while (stack.length && stack[stack.length - 1][0] <= value) {
      const [old, many] = stack.pop();
      bestSum = mod(bestSum - mod(old) * many);
      width += many;
    }
    stack.push([value, width]);
    bestSum = mod(bestSum + mod(value) * width);
    total = (total + bestSum + (done % M) * (r + 1)) % M;
  }
  return total;
}

const n = data[0];
const arrive = [], need = [];
for (let i = 0; i < n; i++) {
  arrive.push(data[2 * i + 1]);
  need.push(data[2 * i + 2]);
}
console.log(String(finishSum(arrive, need)));
