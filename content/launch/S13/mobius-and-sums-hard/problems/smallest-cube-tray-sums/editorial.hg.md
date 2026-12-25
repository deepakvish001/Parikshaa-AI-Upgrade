## Samasya

**n tak har team size t ke liye wo sabse chhota s jodo jiska cube t se divide hota hai.**

```text
Input   Output
10      41
```

Teams 1, 2, 3, 5, 6, 7 aur 10 ko apne size jitni side chahiye. 4 aur 8 ko 2 chahiye, aur 9 ko 3. Sum 34 + 4 + 3 = 41 hai.

## Samasya samjho

- s ka cube t se divide hona chahiye, khud s nahi.
- Remainder sirf ant me lo: sides asli numbers hain.
- `n` 10^11 tak hai, to har team par ek step bhi bahut zyada hai.

> **Note:** Agar p, t ko theek e baar divide karta hai, to s me p theek `⌈e / 3⌉` baar chahiye. To side f(t) multiplicative hai.

## Hal tak pahuncho

### Example 1: 48 ki team

48 = 2⁴ · 3 hai. Prime 2 do baar chahiye, kyunki 2³ me wo sirf teen baar hai. Prime 3 ek baar chahiye. To side 4 · 3 = 12 hai, aur 12³ = 1728 = 48 · 36.

**Kyun ye example?** Exponent 4 par side alag-alag primes ka product nahi rehti.

### Brute force

Har side factors se nikaalne me 10^11 teams hain, bahut zyada.

### Optimal

t ke divisors k par `f(t) = Σ h(k) · (t / k)` likho. Prime powers par `h(p^e) = f(p^e) - p · f(p^(e-1))`. e = 1, 4, 7, … par ye 0 hai aur baaki par `p^⌈e/3⌉ · (1 - p)`. To h tabhi 0 nahi hota jab k ke saare primes kam se kam do baar aayein. In k par prime by prime chalo, `p²` bada hote hi ruko, aur `h(k) · (1 + 2 + … + ⌊n / k⌋)` jodo.

## Code likho

Input padho, `sumOfSides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:smallest-cube-tray-sums-run]]

Time complexity O(√n) hai aur extra space O(√n) hai.

Aam galti: exponent 5 ya 6 ko exponent 2 jaisa maan lena. Wahan side me p² aa chuka hai.

**Mushkil function ko aise aasan function se compare karo jo primes par same ho; fark bahut kam jagah hota hai.**
