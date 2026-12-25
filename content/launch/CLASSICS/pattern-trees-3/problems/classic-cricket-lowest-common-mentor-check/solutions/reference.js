const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Players are 1..n, player 1 is at the top, 0 means nobody. Return a jersey number or -1.
function commonMentor(n, a, b, jersey, left, right) {
  const order = [1];
  for (let i = 0; i < order.length; i++) {
    const player = order[i];
    if (left[player]) order.push(left[player]);
    if (right[player]) order.push(right[player]);
  }
  const found = new Int32Array(n + 1);
  for (let i = n - 1; i >= 0; i--) {
    const player = order[i];
    let mask = found[left[player]] | found[right[player]];
    if (jersey[player] === a) mask |= 1;
    if (jersey[player] === b) mask |= 2;
    found[player] = mask;
    if (mask === 3) return jersey[player];
  }
  return -1;
}

const [n, a, b] = data;
const jersey = [0], left = [0], right = [0];
for (let i = 1; i <= n; i++) {
  jersey.push(data[3 * i]);
  left.push(data[3 * i + 1]);
  right.push(data[3 * i + 2]);
}
console.log(commonMentor(n, a, b, jersey, left, right));
