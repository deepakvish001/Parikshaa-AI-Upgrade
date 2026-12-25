const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// left[i] and right[i] are the children of post i, 0 for none. Return an array of walks.
function pathSum(n, val, left, right, target) {
  const found = [];
  const path = [];
  const walk = (post, need) => {
    path.push(val[post]);
    need -= val[post];
    if (!left[post] && !right[post]) {
      if (need === 0) found.push(path.slice());
    } else {
      if (left[post]) walk(left[post], need);
      if (right[post]) walk(right[post], need);
    }
    path.pop();
  };
  walk(1, target);
  return found;
}

const n = data[0];
const target = data[1];
const val = [0, ...data.slice(2, 2 + n)];
const left = [0];
const right = [0];
for (let i = 0; i < n; i++) {
  left.push(data[2 + n + 2 * i]);
  right.push(data[3 + n + 2 * i]);
}
const found = pathSum(n, val, left, right, target);
console.log([found.length, ...found.map((p) => p.join(" "))].join("\n"));
