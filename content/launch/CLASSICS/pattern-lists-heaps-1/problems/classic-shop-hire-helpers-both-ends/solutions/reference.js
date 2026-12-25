const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A min-heap of numbers: cost * 1000000 + place, so equal costs are ordered by place.
function heapPush(h, x) {
  let i = h.length;
  h.push(x);
  while (i > 0 && h[(i - 1) >> 1] > x) {
    h[i] = h[(i - 1) >> 1];
    i = (i - 1) >> 1;
  }
  h[i] = x;
}

function heapPop(h) {
  const top = h[0];
  const last = h.pop();
  if (h.length === 0) return top;
  let i = 0;
  while (2 * i + 1 < h.length) {
    let child = 2 * i + 1;
    if (child + 1 < h.length && h[child + 1] < h[child]) child++;
    if (h[child] >= last) break;
    h[i] = h[child];
    i = child;
  }
  h[i] = last;
  return top;
}

// Hire k people, each time the cheapest among the first c and the last c left. Return the total.
function hireCost(cost, k, c) {
  const front = [];
  const back = [];
  let left = 0;
  let right = cost.length - 1;
  let total = 0;
  for (let round = 0; round < k; round++) {
    while (front.length < c && left <= right) {
      heapPush(front, cost[left] * 1000000 + left);
      left++;
    }
    while (back.length < c && left <= right) {
      heapPush(back, cost[right] * 1000000 + right);
      right--;
    }
    const fromFront = front.length > 0 && (back.length === 0 || front[0] < back[0]);
    total += Math.floor(heapPop(fromFront ? front : back) / 1000000);
  }
  return total;
}

const [n, k, c] = data;
console.log(String(hireCost(data.slice(3, 3 + n), k, c)));
