const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// h[0..n-1] are the hardnesses, tests[j] = [l, r], 1-based. Return the answers.
function leastStart(h, tests) {
  const n = h.length;
  const need = new Array(tests.length).fill(0);
  const gained = new Float64Array(tests.length);
  const before = new Int32Array(n + 1); // before[i]: rocks of this group among the first i
  for (let low = 1; low <= 1000000; low *= 2) {
    const group = [];
    const total = [0];
    for (let i = 0; i < n; i++) {
      if (h[i] >= low && h[i] < 2 * low) {
        group.push(h[i]);
        total.push(total[total.length - 1] + h[i]);
      }
      before[i + 1] = group.length;
    }
    const smallest = [Int32Array.from(group)];
    for (let half = 1; 2 * half <= group.length; half *= 2) {
      const row = smallest[smallest.length - 1];
      const wide = new Int32Array(group.length - 2 * half + 1);
      for (let i = 0; i < wide.length; i++) wide[i] = Math.min(row[i], row[i + half]);
      smallest.push(wide);
    }
    for (let j = 0; j < tests.length; j++) {
      const a = before[tests[j][0] - 1];
      const b = before[tests[j][1]];
      if (a === b) continue;
      const t = 31 - Math.clz32(b - a);
      const first = Math.min(smallest[t][a], smallest[t][b - (1 << t)]);
      need[j] = Math.max(need[j], first - gained[j]);
      gained[j] += total[b] - total[a];
    }
  }
  return need;
}

const [n, q] = data;
const h = data.slice(2, 2 + n);
const tests = [];
for (let j = 0, at = 2 + n; j < q; j++, at += 2) tests.push([data[at], data[at + 1]]);
console.log(leastStart(h, tests).join("\n"));
