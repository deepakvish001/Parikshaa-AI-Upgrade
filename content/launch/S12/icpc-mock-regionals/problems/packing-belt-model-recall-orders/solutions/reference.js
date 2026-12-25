const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function serveBelt(q, kind, model) {
  const belt = [];
  const of = [0];
  const cut = new Int32Array(100001);
  const live = new Int32Array(100001);
  const answer = [];
  let head = 0;
  let left = 0;
  for (let i = 0; i < q; i++) {
    const k = kind[i];
    const t = model[i];
    if (k === 1) {
      of.push(t);
      belt.push(of.length - 1);
      live[t]++;
      left++;
    } else if (k === 4) {
      left -= live[t];
      live[t] = 0;
      cut[t] = of.length - 1;
    } else {
      let taken = -1;
      while (belt.length > head && taken < 0) {
        const part = k === 2 ? belt[head++] : belt.pop();
        if (part > cut[of[part]]) {
          taken = part;
          live[of[part]]--;
          left--;
        }
      }
      answer.push(taken);
    }
  }
  answer.push(left);
  return answer;
}

const q = data[0];
const kind = [];
const model = [];
for (let i = 0; i < q; i++) {
  kind.push(data[1 + 2 * i]);
  model.push(data[2 + 2 * i]);
}
console.log(serveBelt(q, kind, model).join(" "));
