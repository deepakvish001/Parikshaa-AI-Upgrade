const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// hostel[i] and branch[i] belong to student i.
function quizPairs(hostel, branch) {
  const inHostel = new Map();
  const inBoth = new Map();
  let total = 0;
  for (let i = 0; i < hostel.length; i++) {
    const h = hostel[i];
    const key = h * 1000003 + branch[i];
    total += (inHostel.get(h) || 0) - (inBoth.get(key) || 0);
    inHostel.set(h, (inHostel.get(h) || 0) + 1);
    inBoth.set(key, (inBoth.get(key) || 0) + 1);
  }
  return total;
}

const hostel = [];
const branch = [];
for (let i = 0; i < data[0]; i++) {
  hostel.push(data[2 * i + 1]);
  branch.push(data[2 * i + 2]);
}
console.log(quizPairs(hostel, branch));
