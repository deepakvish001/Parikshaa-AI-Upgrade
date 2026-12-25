## Samasya

**Har naye multiplier ke baad kyariyon 0 se p^k - 1 ke orbits gino.**

```text
Input    Output
5 2 3    13 7 7
24 7 1
```

Niyam 24 modulo 25 me -1 hai aur uska order 2 hai, to 1 + 4/2 + 20/2 = 13 groups. Niyam 7 L ko 4 kar deta hai, to 1 + 4/4 + 20/4 = 7.

## Samasya samjho

- Niyam `gcd(x, m)` ko wahi rakhta hai, kyunki `a`, `p` se divide nahi hota.
- `gcd(x, m) = m / p^j` wali kyariyan `(m / p^j) · u` hain, jahan `u` modulo `p^j` ka unit hai. Aisi phi(p^j) kyariyan hain.
- Bed 0 hamesha apna alag group hai.

> **Note:** Naye niyam aane par groups sirf jud sakte hain, aur wo tabhi badalte hain jab L badhta hai.

## Hal tak pahuncho

### Example 1: 27 kyariyan aur niyam 26 aur 4

p = 3 aur k = 3 lo. Niyam 26 ka order 2 hai: 2, 6 aur 18 kyariyon wali classes 1, 3 aur 9 groups deti hain, plus bed 0, yaani 14. Niyam 4 ka order 9 hai, to L = 18. Modulo 3, 9 aur 27 me size 2, 6 aur 18 hai, to har class ek group hai: kul 4.

**Kyun ye example?** Wahi L chhoti classes me alag alag matra me ghat-ta hai.

### Brute force

Har niyam ke liye har kyari x ko kyari a·x se union karo. Billion kyariyon ke saath ye memory me bhi nahi aata.

### Optimal

Odd prime power ke modulo me primitive root hota hai, to units phi(m) lambai ka ek hi cycle hain. Tab niyamon ke products L size ka wo ek hi subgroup hain, L unke orders ka lcm. Modulo p^j me uski image ka size L / gcd(L, p^(k-j)) hai, kyunki p^j tak wale map ka kernel p^(k-j) size ka hai. Class j ka har group theek itne size ka hai, to phi(p^j) ko usse divide karke jodo, aur bed 0 ke liye 1. Dobara ginti sirf tab karo jab niyam a^L = 1 na maane; L lagbhag 30 baar hi badh sakta hai.

## Code likho

Input padho, `groupCounts` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:garden-ring-beds-same-flower-run]]

Time complexity O(sqrt(m) + n · log m + log^3 m) hai aur extra space O(n) hai.

Aam galti: har class ko usi L se divide karna. Jab p, L ko divide karta hai to neeche wali classes ko kam multipliers dikhte hain.

**Cyclic group me kai multipliers ek jaise chalte hain, aur sirf uska order matter karta hai.**
