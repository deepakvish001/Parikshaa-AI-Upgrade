const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// c[1..n] are the designs, queries holds [l, r]. Return one score a query.
function steadyScores(n, c, queries) {
  const q = queries.length;
  const block = Math.max(1, Math.floor(n / Math.sqrt(q)));
  const keys = queries.map(([l, r]) => {
    const b = Math.floor(l / block);
    return b * 100000 + (b & 1 ? n - r : r);
  });
  const by = queries.map((_, k) => k).sort((a, b) => keys[a] - keys[b]);
  const times = new Int32Array(n + 1);
  const at = new Int32Array(n + 2);
  let score = 0;
  let left = 1;
  let right = 0;
  const add = (design) => {
    const t = ++times[design];
    at[t]++;
    if (t === score + 1 && at[t] >= t) score = t;
  };
  const drop = (design) => {
    const t = times[design]--;
    at[t]--;
    if (t === score && at[t] < t) score--;
  };
  const answer = new Array(q).fill(0);
  for (const k of by) {
    const [l, r] = queries[k];
    while (left > l) add(c[--left]);
    while (right < r) add(c[++right]);
    while (left < l) drop(c[left++]);
    while (right > r) drop(c[right--]);
    answer[k] = score;
  }
  return answer;
}

const n = data[0];
const q = data[1];
const c = [0].concat(data.slice(2, 2 + n));
const queries = [];
for (let k = 0; k < q; k++) queries.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(steadyScores(n, c, queries).join("\n"));
