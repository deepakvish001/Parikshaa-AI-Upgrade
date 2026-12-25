const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// page is sorted; every number is there twice except one. Return that one.
function lonelyToken(page, size) {
  let lo = 0, hi = size - 1;
  while (lo < hi) {
    let mid = (lo + hi) >> 1;
    mid -= mid % 2;
    if (page[mid] === page[mid + 1]) lo = mid + 2;
    else hi = mid;
  }
  return page[lo];
}

let at = 0;
const d = data[at++];
const pages = [];
for (let i = 0; i < d; i++) {
  const k = data[at++];
  pages.push(data.slice(at, at + k));
  at += k;
}
const q = data[at++];
const out = [];
for (let i = 0; i < q; i++) {
  const page = pages[data[at++] - 1];
  out.push(lonelyToken(page, page.length));
}
console.log(out.join("\n"));
