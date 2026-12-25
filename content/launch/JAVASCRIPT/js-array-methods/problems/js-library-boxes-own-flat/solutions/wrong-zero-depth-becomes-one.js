const lines = require("fs").readFileSync(0, "utf8").split("\n");

function myFlat(arr, depth) {
  depth = depth || 1;
  const result = [];
  function walk(box, left) {
    for (let i = 0; i < box.length; i++) {
      if (!(i in box)) continue;
      const item = box[i];
      if (Array.isArray(item) && left > 0) walk(item, left - 1);
      else result.push(item);
    }
  }
  walk(arr, depth);
  return result;
}

function myFlatMap(arr, fn) {
  const mapped = [];
  for (let i = 0; i < arr.length; i++) {
    if (i in arr) mapped.push(fn(arr[i], i, arr));
  }
  return myFlat(mapped, 1);
}

function parse(text) {
  const stack = [[]];
  let i = 0;
  while (i < text.length) {
    const c = text[i];
    if (c === "[") {
      stack.push([]);
      i++;
    } else if (c === "]") {
      const box = stack.pop();
      const parent = stack[stack.length - 1];
      parent.push(box);
      i++;
    } else if (c === ",") {
      i++;
    } else {
      let j = i;
      while (text[j] !== "," && text[j] !== "]") j++;
      const word = text.slice(i, j);
      const parent = stack[stack.length - 1];
      if (word === "_") parent.length += 1;
      else parent.push(/^[a-z]+$/.test(word) ? word : Number(word));
      i = j;
    }
  }
  return stack[0][0];
}

function show(value) {
  const out = [];
  const todo = [{ value }];
  while (todo.length > 0) {
    const next = todo.pop();
    if (next.text !== undefined) {
      out.push(next.text);
      continue;
    }
    const x = next.value;
    if (!Array.isArray(x)) {
      out.push(String(x));
      continue;
    }
    out.push("[");
    todo.push({ text: "]" });
    for (let i = x.length - 1; i >= 0; i--) {
      todo.push(i in x ? { value: x[i] } : { text: "_" });
      if (i > 0) todo.push({ text: "," });
    }
  }
  return out.join("");
}

const OFF = ["flat", "flatMap", "concat"];
const saved = {};
for (const name of OFF) saved[name] = Array.prototype[name];
const off = () => { throw new Error("switched off"); };
function guarded(work) {
  for (const name of OFF) Array.prototype[name] = off;
  try {
    return work();
  } finally {
    for (const name of OFF) Array.prototype[name] = saved[name];
  }
}

function step(v, i, a) {
  if (Array.isArray(v)) return v;
  if (typeof v === "string") return [[v, i]];
  if (v % 5 === 0) return [];
  if (v % 7 === 0) return [a.length];
  if (v % 2 === 0) return [v, , i];
  return v;
}

const q = Number(lines[0]);
const out = [];
for (let t = 1; t <= q; t++) {
  const parts = lines[t].trim().split(" ");
  const box = parse(parts[parts.length - 1]);
  let result;
  if (parts[0] === "flat") {
    const d = parts[1];
    result = guarded(() => (d === "-" ? myFlat(box) : myFlat(box, d === "inf" ? Infinity : Number(d))));
  } else {
    result = guarded(() => myFlatMap(box, step));
  }
  out.push(show(result) + " " + show(box) + (result === box ? " same" : ""));
}
console.log(out.join("\n"));
