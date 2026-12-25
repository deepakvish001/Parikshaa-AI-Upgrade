const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the coupling time of every wagon, -1 if never.
function couplingTimes(pos, speed) {
  const n = pos.length;
  const ans = new Array(n).fill(-1);
  const stack = [];
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length) {
      const j = stack[stack.length - 1];
      if (speed[i] > speed[j]) {
        const t = (pos[j] - pos[i]) / (speed[i] - speed[j]);
        if (ans[j] < 0 || t < ans[j]) {
          ans[i] = t;
          break;
        }
      }
      stack.pop();
    }
    stack.push(i);
  }
  return ans;
}

const n = data[0];
const pos = [];
const speed = [];
for (let i = 0; i < n; i++) {
  pos.push(data[2 * i + 1]);
  speed.push(data[2 * i + 2]);
}
const out = couplingTimes(pos, speed).map((t) => {
  if (t < 0) return "-1";
  const micro = Math.round(t * 1e6);
  return Math.floor(micro / 1e6) + "." + String(1000000 + (micro % 1000000)).slice(1);
});
console.log(out.join(" "));
