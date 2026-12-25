## Samasya

**Zyada se zyada k draws me sabse achhi rakho-ya-nikalo strategy ka expected prize nikalo.**

```text
Input   Output
3 2     6.3333333333
2 4 9
```

Ek draw me value average 5 hai. Do draws me pehla card tabhi rakhte ho jab wo 5 se bada ho, jisse 19/3 milta hai.

## Samasya samjho

- Phenka hua card dabbe me wapas jaata hai.
- Aakhri card rakhna hi padta hai.
- Zyada draws bache hon to zyada nakhre kar sakte ho.

> **Note:** Aakhir se socho: t draws ki value, t - 1 draws ki value se banti hai.

## Hal tak pahuncho

### Example 1: ek chhota jackpot dabba

Cards 0 aur 8, teen draws. Ek draw ki value 4. Do draws: (4 + 8) / 2 = 6. Teen draws: (6 + 8) / 2 = 7.

**Kyun ye example?** Threshold har baar upar jaata hai, aur best card se doori aadhi hoti jaati hai.

### Brute force

E = max(card, E) ka average k baar dohrao. k = 10^12 me ye kabhi khatam nahi hota.

### Optimal

Cards sort karo. E kabhi girta nahi. Jab theek c cards E tak hain, ek step E' = (c·E + S) / n hai, jahan S baaki cards ka jod hai. Ye F = S / (n - c) ki taraf jaata hai, aur t steps baad F - E (c/n)^t guna reh jaata hai. Logarithm se wo t milta hai jab E agle card tak pahunchta hai. Aise zyada se zyada n jumps hain.

## Code likho

Input padho, `bestPrize` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:scratch-card-keep-or-throw-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: kuch fixed steps ke baad ye maan kar ruk jaana ki value set ho gayi.

**Baar baar hone wala linear step, segment dar segment, power se kooda ja sakta hai.**
