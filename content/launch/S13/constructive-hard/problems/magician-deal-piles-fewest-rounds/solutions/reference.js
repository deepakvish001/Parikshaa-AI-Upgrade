const data = require("fs").readFileSync(0, "utf8").split(/\s+/).filter(Boolean).map(Number);

// Return the rounds; each round lists the spots (1..p) in dealing order.
function dealPlan(n, p, deck) {
  const place = new Int32Array(n + 1);
  const code = new Int32Array(n + 1);
  deck.forEach((card, i) => (place[card] = i));
  let k = 0, codes = 1;
  while (true) {
    for (let v = 2; v <= n; v++) {
      const split = place[v] < place[v - 1] === (k % 2 === 0);
      code[v] = code[v - 1] + (split ? 1 : 0);
    }
    if (codes > code[n]) break;
    k++;
    codes *= p;
  }
  const rounds = [];
  let power = 1;
  for (let r = 1; r <= k; r++) {
    const piles = Array.from({ length: p }, () => []);
    const spots = deck.map((card) => {
      let s = Math.floor(code[card] / power) % p;
      if ((k - r) % 2 === 1) s = p - 1 - s;
      piles[s].push(card);
      return s + 1;
    });
    rounds.push(spots);
    deck = [];
    for (const pile of piles) for (let i = pile.length - 1; i >= 0; i--) deck.push(pile[i]);
    power *= p;
  }
  return rounds;
}

const [n, p] = data;
const rounds = dealPlan(n, p, data.slice(2, n + 2));
console.log([rounds.length, ...rounds.map((spots) => spots.join(" "))].join("\n"));
