const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// A max-heap of places.
const heap = [0];

function push(x) {
  let i = heap.length;
  heap.push(x);
  while (i > 1 && heap[i >> 1] < x) {
    heap[i] = heap[i >> 1];
    i >>= 1;
  }
  heap[i] = x;
}

function pop() {
  const top = heap[1];
  const x = heap.pop();
  const n = heap.length - 1;
  if (n === 0) return top;
  let i = 1;
  while (2 * i <= n) {
    let child = 2 * i;
    if (child < n && heap[child + 1] > heap[child]) child++;
    if (heap[child] <= x) break;
    heap[i] = heap[child];
    i = child;
  }
  heap[i] = x;
  return top;
}

// type[i] is 1 (add) or 2 (take out), hour[i] is the ready hour. Return the q answers.
function finishHours(k, type, hour) {
  let top = 0;
  for (const a of hour) top = Math.max(top, a);
  const digit = new Int32Array(top + 40);
  const listed = new Uint8Array(top + 40);
  const answers = [];
  for (let i = 0; i < type.length; i++) {
    let place = hour[i];
    const step = type[i] === 1 ? 1 : -1;
    digit[place] += step;
    while (Math.abs(digit[place]) === k) {
      digit[place] = 0;
      place++;
      digit[place] += step;
    }
    if (digit[place] !== 0 && !listed[place]) {
      listed[place] = 1;
      push(place);
    }
    let answer;
    while (true) {
      while (digit[heap[1]] === 0) listed[pop()] = 0;
      const high = heap[1];
      if (digit[high] > 1) {
        answer = high + 1;
        break;
      }
      pop();
      while (heap.length > 1 && digit[heap[1]] === 0) listed[pop()] = 0;
      const low = heap.length > 1 ? heap[1] : -1;
      if (low >= 0 && low === high - 1 && digit[low] < 0) {
        // 1 at place high is k at place low: the top digit goes away
        digit[high] = 0;
        listed[high] = 0;
        digit[low] += k;
        continue;
      }
      push(high);
      answer = low < 0 || digit[low] < 0 ? high : high + 1;
      break;
    }
    answers.push(answer);
  }
  return answers;
}

const [k, q] = data;
const type = [];
const hour = [];
for (let i = 0; i < q; i++) {
  type.push(data[2 + 2 * i]);
  hour.push(data[3 + 2 * i]);
}
console.log(finishHours(k, type, hour).join("\n"));
