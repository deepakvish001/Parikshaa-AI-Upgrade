const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter((s) => s.length > 0);

// a and b are increasing with no repeats. Return every roll number of either list, increasing, each once.
function mergeLists(a, b) {
  let i = 0;
  let j = 0;
  const merged = [];
  while (i < a.length && j < b.length) {
    if (a[i] < b[j]) {
      merged.push(a[i]);
      i++;
    } else if (a[i] > b[j]) {
      merged.push(b[j]);
      j++;
    } else {
      merged.push(a[i]);
      i++;
      j++;
    }
  }
  while (i < a.length) {
    merged.push(a[i]);
    i++;
  }
  while (j < b.length) {
    merged.push(b[j]);
    j++;
  }
  return merged;
}

function main() {
  const n = Number(data[0]);
  const m = Number(data[1]);
  const a = data.slice(2, 2 + n).map(Number);
  const b = data.slice(2 + n, 2 + n + m).map(Number);
  process.stdout.write(mergeLists(a, b).join(" ") + "\n");
}

main();
