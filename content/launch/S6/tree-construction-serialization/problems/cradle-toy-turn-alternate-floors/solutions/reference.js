const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the record of the toy after the swaps.
function turnedRecord(record) {
  const m = record.length;
  const left = new Int32Array(m);
  const right = new Int32Array(m);
  const places = [];
  for (let i = 0; i < m; i++) {
    if (places.length) {
      const place = places.pop();
      if (place % 2 === 0) left[place / 2] = i;
      else right[(place - 1) / 2] = i;
    }
    if (record[i]) places.push(2 * i + 1, 2 * i);
  }
  const out = [];
  const stack = [[0, 1]];
  while (stack.length) {
    const [at, floor] = stack.pop();
    out.push(record[at]);
    if (record[at]) {
      const a = floor % 2 ? right[at] : left[at];
      const b = floor % 2 ? left[at] : right[at];
      stack.push([b, floor + 1], [a, floor + 1]);
    }
  }
  return out;
}

console.log(turnedRecord(data.slice(1)).join(" "));
