const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// lists[i] is the sorted list of postman i. Return the smallest code in all lists, or -1.
function commonVillage(r, c, lists) {
  const at = new Int32Array(r);
  for (const x of lists[0]) {
    let everywhere = true;
    for (let i = 1; i < r; i++) {
      const row = lists[i];
      while (at[i] < c && row[at[i]] < x) at[i]++;
      if (at[i] === c) return -1;
      if (row[at[i]] !== x) {
        everywhere = false;
        break;
      }
    }
    if (everywhere) return x;
  }
  return -1;
}

const r = data[0], c = data[1];
const lists = [];
for (let i = 0; i < r; i++) lists.push(data.slice(2 + i * c, 2 + (i + 1) * c));
console.log(commonVillage(r, c, lists));
