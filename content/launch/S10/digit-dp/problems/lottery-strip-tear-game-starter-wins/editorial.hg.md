## Samasya

**Range ke wo tickets gino jin par pehla player zyada score ke saath khatam karta hai.**

```text
Input       Output
1008 1012   4
```

1008 par Meera pehle 8 le kar aage rehti hai. 1010 par dono ka best tie hi hai.

## Samasya samjho

- Khane sirf right end se phatte hain.
- Player ek ya do khane leta hai.
- Jeet matlab score difference strictly positive.

> **Note:** Ek ticket solve karna aasaan hai. Tickets ki ginti mushkil hai.

## Hal tak pahuncho

### Example 1: left se values

Ticket 253 lo. Sirf `2` bacha ho to value 2. `25` par player dono leta hai: 7. `253` par 3 lene se 3 − 7 = −4 milta hai, ya 53 lene se 8 − 2 = 6. To value 6 hai aur pehla player jeetta hai.

**Kyun ye example?** Har nayi value sirf pichhli do values aur do digits se banti hai.

### Brute force

Har ticket ka game khelo. 10^18 tak tickets ho to ye khatam nahi hoga.

### Optimal

V(i) pehle i digits bache hone par best difference hai. V(i) = max(d(i) − V(i−1), d(i) + d(i−1) − V(i−2)), yaani d(i) − min(V(i−1), V(i−2) − d(i−1)). To agle digit ko sirf pair (V(i), V(i−1) − d(i)) chahiye. Ye numbers chhote rehte hain, isliye states kam hain. Is state ke saath bound par digit DP chalao, aur ticket ko pehle nonzero digit se shuru karo. R tak V > 0 wale gino, phir L − 1 tak ki ginti ghatao.

## Code likho

Input padho, `countStarterWins` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lottery-strip-tear-game-starte-run]]

Time complexity O(len · S · 10) hai aur extra space O(S) hai.

Aam galti: tie ko jeet ginna, ya L − 1 ki jagah L tak ghatana.

**Jo game chhoti DP se solve hota hai, wo khud digit DP ki state ban sakta hai.**
