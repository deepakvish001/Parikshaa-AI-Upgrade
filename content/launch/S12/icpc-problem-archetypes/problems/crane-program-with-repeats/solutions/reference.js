const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean);

// a piece is [drives, dx, dy, turn, minX, maxX, minY, maxY]
function turnBy(x, y, r) {
  if (r === 1) return [y, -x];
  if (r === 2) return [-x, -y];
  if (r === 3) return [-y, x];
  return [x, y];
}

function joinPieces(a, b) {
  const s = turnBy(b[1], b[2], a[3]);
  const p = turnBy(b[4], b[6], a[3]);
  const q = turnBy(b[5], b[7], a[3]);
  return [a[0] + b[0], a[1] + s[0], a[2] + s[1], (a[3] + b[3]) % 4,
    Math.min(a[4], a[1] + Math.min(p[0], q[0])), Math.max(a[5], a[1] + Math.max(p[0], q[0])),
    Math.min(a[6], a[2] + Math.min(p[1], q[1])), Math.max(a[7], a[2] + Math.max(p[1], q[1]))];
}

function repeatPiece(body, k) {
  if (body[3] === 0) {
    const farX = (k - 1) * body[1];
    const farY = (k - 1) * body[2];
    return [k * body[0], k * body[1], k * body[2], 0,
      Math.min(body[4], body[4] + farX), Math.max(body[5], body[5] + farX),
      Math.min(body[6], body[6] + farY), Math.max(body[7], body[7] + farY)];
  }
  const period = body[3] === 2 ? 2 : 4;
  let whole = [0, 0, 0, 0, 0, 0, 0, 0];
  let rest = whole;
  for (let copy = 0; copy < Math.min(k, period); copy++) {
    if (copy === k % period) rest = whole;
    whole = joinPieces(whole, body);
  }
  if (k < period) rest = whole;
  return [k * body[0], rest[1], rest[2], (k * body[3]) % 4, whole[4], whole[5], whole[6], whole[7]];
}
function craneProgram(program, times) {
  const nodes = [];
  const stack = [{ k: 1, kids: [], sums: [[0, 0, 0, 0, 0, 0, 0, 0]] }];
  let number = 0;
  for (const ch of program) {
    if (ch >= "0" && ch <= "9") {
      number = number * 10 + Number(ch);
      continue;
    }
    if (ch === "(") {
      stack.push({ k: number, kids: [], sums: [[0, 0, 0, 0, 0, 0, 0, 0]] });
      number = 0;
      continue;
    }
    let child = -1;
    let piece = [0, 0, 0, ch === "R" ? 1 : 3, 0, 0, 0, 0];
    if (ch === ")") {
      const done = stack.pop();
      piece = repeatPiece(done.sums[done.sums.length - 1], done.k);
      nodes.push(done);
      child = nodes.length - 1;
    } else if (ch === "F") {
      piece = [1, 0, 1, 0, 0, 0, 0, 1];
    }
    const top = stack[stack.length - 1];
    top.kids.push(child);
    top.sums.push(joinPieces(top.sums[top.sums.length - 1], piece));
  }
  const root = stack[0];
  const answer = root.sums[root.sums.length - 1].slice(4);
  for (let t of times) {
    let x = 0;
    let y = 0;
    let h = 0;
    let node = root;
    while (t > 0) {
      let low = 0;
      let high = node.sums.length;
      while (low < high) {
        const mid = (low + high) >> 1;
        if (node.sums[mid][0] < t) low = mid + 1;
        else high = mid;
      }
      const before = node.sums[low - 1];
      let s = turnBy(before[1], before[2], h);
      x += s[0];
      y += s[1];
      h = (h + before[3]) % 4;
      t -= before[0];
      const child = node.kids[low - 1];
      if (child < 0) {
        s = turnBy(0, 1, h);
        x += s[0];
        y += s[1];
        break;
      }
      node = nodes[child];
      const body = node.sums[node.sums.length - 1];
      const full = Math.floor((t - 1) / body[0]);
      t -= full * body[0];
      if (body[3] === 0) {
        s = turnBy(body[1], body[2], h);
        x += full * s[0];
        y += full * s[1];
      } else {
        for (let copy = 0; copy < full % 4; copy++) {
          s = turnBy(body[1], body[2], h);
          x += s[0];
          y += s[1];
          h = (h + body[3]) % 4;
        }
      }
    }
    answer.push(x + 0, y + 0);
  }
  return answer;
}

const answer = craneProgram(data[0], data.slice(2).map(Number));
console.log(answer.slice(0, 4).map((v) => v + 0).join(" "));
const lines = [];
for (let i = 4; i < answer.length; i += 2) lines.push(`${answer[i] + 0} ${answer[i + 1] + 0}`);
console.log(lines.join("\n"));
