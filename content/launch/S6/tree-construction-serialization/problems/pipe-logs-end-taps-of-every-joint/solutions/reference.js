const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [first, last]: first[v-1] and last[v-1] belong to joint v.
function jointEnds(walking, repair) {
  const n = walking.length;
  const left = new Int32Array(n + 1);
  const right = new Int32Array(n + 1);
  const stack = [repair[n - 1]];
  let done = n - 1;
  for (let i = n - 2; i >= 0; i--) {
    const joint = repair[i];
    let last = 0;
    while (stack.length && stack[stack.length - 1] === walking[done]) {
      last = stack.pop();
      done--;
    }
    if (last) left[last] = joint;
    else right[stack[stack.length - 1]] = joint;
    stack.push(joint);
  }
  const low = new Array(n + 1);
  const high = new Array(n + 1);
  for (const v of repair) {
    low[v] = left[v] ? low[left[v]] : v;
    high[v] = right[v] ? high[right[v]] : v;
  }
  return [low.slice(1), high.slice(1)];
}

const n = data[0];
const [low, high] = jointEnds(data.slice(1, n + 1), data.slice(n + 1));
console.log(low.map((a, i) => a + " " + high[i]).join("\n"));
