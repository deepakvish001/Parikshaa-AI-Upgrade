const lines = require("fs").readFileSync(0, "utf8").split("\n");

function myMap(arr, fn) {
  const result = new Array(arr.length);
  for (let i = 0; i < arr.length; i++) {
    if (i in arr) result[i] = fn(arr[i], i, arr);
  }
  return result;
}

function myFilter(arr, fn) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (i in arr && fn(arr[i], i, arr)) result.push(arr[i]);
  }
  return result;
}

function myReduce(arr, fn, init) {
  let i = 0;
  let acc = init;
  if (arguments.length < 3) {
    while (i < arr.length && !(i in arr)) i++;
    if (i === arr.length) throw new TypeError("nothing to reduce");
    acc = arr[i++];
  }
  for (; i < arr.length; i++) {
    if (i in arr) acc = fn(acc, arr[i], i, arr);
  }
  return acc;
}

const OFF = ["map", "filter", "reduce", "reduceRight", "forEach", "flat", "flatMap"];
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

function show(arr) {
  if (!Array.isArray(arr)) return String(arr);
  const parts = [];
  for (let i = 0; i < arr.length; i++) parts.push(i in arr ? String(arr[i]) : "_");
  return "[" + parts.join(",") + "]";
}

let calls = 0;
const forMap = (v, i, a) => { calls++; return v * 10 + i + a.length * 1000; };
const forFilter = (v, i, a) => { calls++; return (v + i) % 2 === 0 || v > a.length; };
const forReduce = (acc, v, i, a) => {
  calls++;
  return ((acc === undefined ? 500 : acc) * 3 + v + i * a.length) % 100003;
};

const q = Number(lines[0]);
const out = [];
for (let t = 1; t <= q; t++) {
  const parts = lines[t].trim().split(" ");
  const kind = parts[0];
  let at = 1;
  let init;
  if (kind === "reduce") {
    init = Number(parts[1]);
    at = 2;
  }
  const size = Number(parts[at]);
  const arr = new Array(size);
  for (let i = 0; i < size; i++) {
    if (parts[at + 1 + i] !== "_") arr[i] = Number(parts[at + 1 + i]);
  }
  calls = 0;
  let text;
  try {
    const result = guarded(() => {
      if (kind === "map") return myMap(arr, forMap);
      if (kind === "filter") return myFilter(arr, forFilter);
      if (kind === "first") return myReduce(arr, forReduce);
      return myReduce(arr, forReduce, init);
    });
    text = show(result);
  } catch (error) {
    text = error.constructor.name;
  }
  out.push(text + " calls=" + calls);
}
console.log(out.join("\n"));
