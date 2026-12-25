const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

function countPairs(boxes) {
  const seen = [new Map(), new Map(), new Map()];
  const sums = [0, 0, 0];
  const add = (level, key) => {
    const before = seen[level].get(key) || 0;
    sums[level] += before;
    seen[level].set(key, before + 1);
  };
  for (const box of boxes) {
    const [a, b, c] = [...box].sort((x, y) => x - y);
    add(0, a);
    add(0, b);
    add(0, c);
    add(1, a * 100001 + b);
    add(1, a * 100001 + c);
    add(1, b * 100001 + c);
    add(2, (a * 100001 + b) * 100001 + c);
  }
  return sums[0] - 2 * sums[1] + 3 * sums[2];
}

const boxes = [];
for (let i = 0; i < data[0]; i++) boxes.push(data.slice(1 + 3 * i, 4 + 3 * i));
console.log(countPairs(boxes));
