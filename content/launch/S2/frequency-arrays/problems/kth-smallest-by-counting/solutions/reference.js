const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// The count array needs one box per value from 0 to the largest value: top + 1 boxes.
function kthSmallestValues(a, ks) {
  let top = 0;
  for (const x of a) if (x > top) top = x;
  const cnt = new Int32Array(top + 1);
  for (const x of a) cnt[x]++;
  const answers = [];
  for (const k of ks) {
    let run = 0; // starts again at 0 for every query
    for (let v = 0; v <= top; v++) {
      if (cnt[v] === 0) continue;
      run += cnt[v];
      if (run >= k) {
        answers.push(v);
        break;
      }
    }
  }
  return answers;
}

const n = Number(data[0]);
const q = Number(data[1]);
const a = new Array(n);
for (let i = 0; i < n; i++) a[i] = Number(data[2 + i]);
const ks = new Array(q);
for (let j = 0; j < q; j++) ks[j] = Number(data[2 + n + j]);
process.stdout.write(kthSmallestValues(a, ks).join("\n") + "\n");
