const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// up[i] for i = 2..n and worth[i] for i = 1..n (index 0 is not used). Return an array of n answers.
function bestPlans(n, ropes, up, worth) {
  let below = new Float64Array(n + 1); // best plan of v's own side with one rope less
  let beyond = new Float64Array(n + 1); // the same for the parent's side
  let answer = [];
  const levels = Math.min(ropes, 16);
  for (let level = 0; level <= levels; level++) {
    const total = Float64Array.from(worth);
    const first = new Float64Array(n + 1);
    const second = new Float64Array(n + 1);
    const nowBelow = new Float64Array(n + 1);
    const nowBeyond = new Float64Array(n + 1);
    const who = new Int32Array(n + 1);
    for (let v = n; v >= 1; v--) {
      const now = total[v] + first[v];
      nowBelow[v] = now;
      const p = up[v];
      const extra = now - below[v];
      total[p] += below[v];
      if (extra > first[p]) {
        second[p] = first[p];
        first[p] = extra;
        who[p] = v;
      } else if (extra > second[p]) {
        second[p] = extra;
      }
    }
    for (let v = 2; v <= n; v++) {
      const p = up[v];
      const now = total[p] - below[v] + (who[p] === v ? second[p] : first[p]);
      nowBeyond[v] = now;
      const extra = now - beyond[v];
      total[v] += beyond[v];
      if (extra > first[v]) {
        second[v] = first[v];
        first[v] = extra;
        who[v] = 0;
      } else if (extra > second[v]) {
        second[v] = extra;
      }
    }
    below = nowBelow;
    beyond = nowBeyond;
    answer = [];
    for (let v = 1; v <= n; v++) answer.push(total[v] + first[v]);
  }
  return answer;
}

const [n, ropes] = data;
const worth = [0, ...data.slice(2, n + 2)];
const up = [0, 0, ...data.slice(n + 2)];
console.log(bestPlans(n, ropes, up, worth).join(" "));
