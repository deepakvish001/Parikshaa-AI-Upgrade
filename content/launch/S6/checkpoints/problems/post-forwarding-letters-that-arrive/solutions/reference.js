const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// to[i] for i = 1..n. Return [delivered, most forwards].
function deliveredLetters(n, to) {
  const back = Array.from({ length: n + 1 }, () => []);
  for (let i = 1; i <= n; i++) back[to[i]].push(i);
  const order = back[0].slice();
  const forwards = new Int32Array(n + 1);
  let longest = 0;
  for (let head = 0; head < order.length; head++) {
    const office = order[head];
    for (const before of back[office]) {
      forwards[before] = forwards[office] + 1;
      longest = Math.max(longest, forwards[before]);
      order.push(before);
    }
  }
  return [order.length, longest];
}

const n = data[0];
console.log(deliveredLetters(n, [0, ...data.slice(1)]).join(" "));
