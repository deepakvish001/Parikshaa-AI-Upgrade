## Samasya

**n tak ki har length ke har pattern ke quiet turns ki ginti jodo.**

```text
Input   Output
6 2     168
```

Length 6 ke turns ke gcd 6, 1, 2, 3, 2, 1 hain. Ye 64, 2, 4, 8, 4 aur 2 patterns ke liye quiet hain, yani 84. Chhe lengths milkar 168 deti hain.

## Samasya samjho

- Pattern har us turn ke liye ek baar gina jaata hai jo use wahi rakhta hai.
- Jo patterns ek doosre ko ghumakar bante hain, wo bhi alag patterns hain.
- `k` modulus se bada ho sakta hai, to pehle uska remainder lo.

> **Note:** `t` ka turn jagahon ko `gcd(m, t)` groups me baandhta hai. Har group ka ek colour chahiye, to `k^gcd(m, t)` patterns wahi rehte hain.

## Hal tak pahuncho

### Example 1: chaar jagah

Length 4 aur k = 3 lo. Turn 0 par 81 patterns wahi rehte hain. Turn 1 aur 3 ka gcd 1 hai, aur har ek 3 patterns rakhta hai. Turn 2 ka gcd 2 hai, to 9. Total 96, jo φ(1)·81 + φ(2)·9 + φ(4)·3 hai.

**Kyun ye example?** 4 ka har divisor aata hai, to dikhta hai ki totients kahan se aate hain.

### Brute force

Har length aur turn dekhna karib n² / 2 pairs hai, limit par 5 · 10^17.

### Optimal

Length m me `φ(g)` turns ka gcd `m / g` hota hai. g ko bahar rakho: lengths g, 2g, 3g, … milkar `φ(g) · (k + k² + … + k^(n/g))` deti hain. Bracket sirf `n / g` par depend karta hai, to g ko blocks me kaato. `n / j` par φ ke prefix sums ek baat se milte hain: `Φ(x) + Φ(x/2) + Φ(x/3) + …` ka sum x(x+1)/2 hai. Chhote sieve se lo aur baaki recursion se.

## Code likho

Input padho, `quietTurns` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bead-ring-turns-unchanged-run]]

Time complexity O(n^(2/3) + √n · log n) hai aur extra space O(n^(2/3)) hai.

Aam galti: k ka remainder 1 ho tab bhi geometric sum ka closed form lagana. Tab sum sirf terms ki ginti hai.

**Pehle divisor par sum lo, phir prefix sum sirf block ke ant par chahiye.**
