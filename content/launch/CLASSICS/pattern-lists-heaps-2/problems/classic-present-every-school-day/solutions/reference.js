const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Each list is sorted and may repeat values. Return the values present in all of them.
function commonValues(lists) {
  const result = [];
  if (lists.some((row) => row.length === 0)) return result;
  const k = lists.length;
  const pos = new Int32Array(k);
  let target = lists[0][0];
  let agree = 0;
  let i = 0;
  while (true) {
    const row = lists[i];
    let p = pos[i];
    while (p < row.length && row[p] < target) p++;
    pos[i] = p;
    if (p === row.length) return result;
    const value = row[p];
    if (value === target) {
      agree++;
    } else {
      target = value;
      agree = 1;
    }
    if (agree === k) {
      result.push(target);
      target++;
      agree = 0;
    }
    i = (i + 1) % k;
  }
}

let at = 1;
const lists = [];
for (let i = 0; i < data[0]; i++) {
  const m = data[at];
  lists.push(data.slice(at + 1, at + 1 + m));
  at += 1 + m;
}
const result = commonValues(lists);
console.log(result.length);
if (result.length > 0) console.log(result.join(" "));
