## Samasya

**Din `l` se din `r` tak scoreboard readings jodo, jab roz ke points ek polynomial follow karte hain.**

```text
Input   Output
1 4     20
2 4     4
1 3     20
2 2     2
3 4
1 1
```

f(x) = 2x ho to pehle teen din board 2, 6 aur 12 dikhata hai.

## Samasya samjho

- `points[i]` matlab `f(i+1)`; f ki aur koi value nahi di gayi.
- Board din `l` par zero se shuru hota hai.
- Har jawab modulo 998244353 me hai.

> **Note:** Degree max D wala polynomial D+1 points ki values se tay hota hai, aur Lagrange formula kahin bhi value deta hai, D se bade prime ke modulo me bhi.

## Hal tak pahuncho

### Example 1: constant points

f hamesha 3 ho aur stretch din 2 se 4 ho, to board 3, 6, 9 dikhata hai, score 18. Formula se (4+1)·9 - (6+9+12) = 45 - 27 = 18.

**Kyun ye example?** Ye weight ke split ko haath se check karta hai.

### Brute force

Din dar din jodo. Stretch 10^18 din ka ho sakta hai, to ye namumkin hai.

### Optimal

Din x `r - x + 1` baar gina jaata hai, yaani `(r+1) - x`. To score `(r+1)(P(r)-P(l-1)) - (Q(r)-Q(l-1))` hai. P ki degree k+1 aur Q ki k+2 hai. 0 .. k+2 par f banao, prefix sums lo, aur prefix-suffix products se r aur l-1 par interpolate karo.

## Code likho

Input padho, `seasonScores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-relay-running-totals-run]]

Time complexity O((q + 1) · k) hai aur extra space O(k) hai.

Aam galti: Q ke liye k+2 points lena. Uski degree k+2 ho sakti hai, to k+3 values chahiye.

**Polynomial ka sum ek degree zyada ka polynomial hai, to kuch values kaafi hain.**
