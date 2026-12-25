const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);
const [count, limit, secret, style] = data;
let lied = false;
const state = new Array(count + 1).fill(0); // for each number: 0 fits without a false no, 1 needs one false no, 2 is out
const asked = [];

// Is Nani's number on this list?
function ask(numbers) {
  if (asked.length === limit) {
    console.log("Too many questions");
    process.exit(0);
  }
  asked.push(numbers.slice());
  const read = new Set(numbers);
  let yes;
  if (secret > 0) {
    yes = read.has(secret);
    if (yes && style > 0 && asked.length >= style && !lied) {
      yes = false;
      lied = true;
    }
  } else {
    // she keeps the side that looks harder for you
    const weight = style > 0 ? style : limit - asked.length + 1;
    let balance = 0;
    for (let v = 1; v <= count; v++) {
      if (state[v] === 0) balance += read.has(v) ? weight - 1 : -weight;
      if (state[v] === 1) balance += read.has(v) ? 1 : -1;
    }
    yes = balance > 0;
  }
  for (let v = 1; v <= count; v++) {
    if (yes && !read.has(v)) state[v] = 2;
    if (!yes && read.has(v)) state[v] = Math.min(2, state[v] + 1);
  }
  return yes;
}

// Return the number. Call ask(numbers) at most q times.
function findNumber(n, q) {
  const room = Array.from({ length: q + 1 }, () => new Array(n + 1).fill(-1));
  const pick = Array.from({ length: q + 1 }, () => new Array(n + 1).fill(0));
  room[0][0] = 1;
  room[0][1] = 0;
  for (let r = 1; r <= q; r++) {
    const before = room[r - 1];
    for (let a = 0; a <= n; a++) {
      for (let x = 0; x <= a; x++) {
        if (before[x] < 0 || before[a - x] < x) continue;
        const now = before[x] + before[a - x] - x;
        if (now > room[r][a]) {
          room[r][a] = now;
          pick[r][a] = x;
        }
      }
    }
  }
  let fresh = [], used = [];
  for (let v = 1; v <= n; v++) fresh.push(v);
  let left = q;
  while (fresh.length + used.length > 1) {
    const x = pick[left][fresh.length];
    left--;
    const y = Math.min(used.length, room[left][x]);
    const yes = ask(fresh.slice(0, x).concat(used.slice(0, y)));
    if (yes) {
      fresh = fresh.slice(0, x);
      used = used.slice(0, y);
    } else {
      used = used.slice(y).concat(fresh.slice(0, x));
      fresh = fresh.slice(x);
    }
  }
  return fresh.concat(used)[0];
}

const answer = findNumber(count, limit);
console.log([answer, asked.length, ...asked.map((numbers) => [numbers.length, ...numbers].join(" "))].join("\n"));
