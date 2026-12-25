const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// height[0..n-1] are poles 1..n. asks[k] = [l, r]. Return the answers.
function linksInside(n, height, asks) {
  const byRight = Array.from({ length: n + 1 }, () => []);
  asks.forEach(([l, r], k) => byRight[r].push([l, k]));
  const tree = new Int32Array(n + 1);
  const answer = new Array(asks.length).fill(0);
  const stack = [];
  let total = 0;
  for (let r = 1; r <= n; r++) {
    const h = height[r - 1];
    const partners = [];
    while (stack.length && height[stack[stack.length - 1] - 1] < h) partners.push(stack.pop());
    if (stack.length) {
      partners.push(stack[stack.length - 1]);
      if (height[stack[stack.length - 1] - 1] === h) stack.pop();
    }
    stack.push(r);
    for (let i of partners) {
      total++;
      for (; i <= n; i += i & -i) tree[i]++;
    }
    for (const [l, k] of byRight[r]) {
      let before = 0;
      for (let j = l - 1; j; j &= j - 1) before += tree[j];
      answer[k] = total - before;
    }
  }
  return answer;
}

const n = data[0], q = data[1];
const asks = [];
for (let k = 0; k < q; k++) asks.push([data[2 + n + 2 * k], data[3 + n + 2 * k]]);
console.log(linksInside(n, data.slice(2, 2 + n), asks).join(" "));
