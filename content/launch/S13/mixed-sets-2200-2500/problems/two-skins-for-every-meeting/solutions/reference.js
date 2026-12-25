const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return [even splits, array of n strings], or null when no book fits.
function splitSkins(n, s) {
  const order = s.map((_, i) => i).sort((a, b) => s[a] - s[b]);
  let run = 0;
  for (let k = 1; k <= n; k++) {
    run += s[order[k - 1]];
    if (run < k * (k - 1)) return null;
  }
  if (run !== n * (n - 1)) return null;
  const wins = s.map((x) => x >> 1);
  const odd = order.filter((i) => s[i] % 2 === 1);
  for (let t = 1; t < odd.length; t += 2) wins[odd[t]]++;
  const book = s.map(() => new Array(n).fill("0"));
  const left = order;
  while (left.length > 0) {
    left.sort((a, b) => wins[a] - wins[b]);
    const p = left.pop();
    book[p][p] = ".";
    left.forEach((q, k) => {
      if (k < wins[p]) {
        book[p][q] = "2";
      } else {
        book[q][p] = "2";
        wins[q]--;
      }
    });
  }
  for (let t = 1; t < odd.length; t += 2) {
    const low = odd[t - 1], high = odd[t];
    if (book[low][high] === "2") {
      for (let z = 0; z < n; z++) {
        if (book[high][z] === "2" && book[z][low] === "2") {
          book[high][z] = book[z][low] = "0";
          book[z][high] = book[low][z] = "2";
          break;
        }
      }
    }
    book[low][high] = book[high][low] = "1";
  }
  return [odd.length / 2, book.map((r) => r.join(""))];
}

const found = splitSkins(data[0], data.slice(1, data[0] + 1));
console.log(found === null ? "-1" : `${found[0]}\n${found[1].join("\n")}`);
