const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// kind[i] is 1 (take) or 2 (return), student[i] is who. Return [glasses, most].
function glassUse(q, kind, student) {
  const pile = [];
  const uses = [];
  const held = new Int32Array(100001);
  let most = 0;
  for (let i = 0; i < q; i++) {
    if (kind[i] === 1) {
      if (pile.length === 0) {
        pile.push(uses.length);
        uses.push(0);
      }
      const g = pile.pop();
      uses[g]++;
      most = Math.max(most, uses[g]);
      held[student[i]] = g;
    } else {
      pile.push(held[student[i]]);
    }
  }
  return [uses.length, most];
}

const q = data[0];
const kind = [];
const student = [];
for (let i = 0; i < q; i++) {
  kind.push(data[1 + 2 * i]);
  student.push(data[2 + 2 * i]);
}
console.log(glassUse(q, kind, student).join(" "));
