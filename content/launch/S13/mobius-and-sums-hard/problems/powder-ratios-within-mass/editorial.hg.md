## Samasya

**n gram ke scale par kitne alag ratios x : y bante hain, gino.**

```text
Input    Output
13 1 2   28
```

13 gram, p = 1 aur q = 2 par 36 mixes hain. Inme 6 me dono numbers even hain aur 2 me dono 3 ke multiples. Baaki 28 apne ratio ke sabse halke mixes hain.

## Samasya samjho

- Mix me dono powders hone chahiye.
- Agar koi ratio scale par aata hai, to uske sabse chhote whole numbers bhi aate hain.
- To har ratio gcd 1 wala ek pair (x, y) hai.

> **Note:** Common divisor d par `p·x + q·y ≤ n / d` aur `≤ ⌊n / d⌋` ek hi baat hai, kyunki left side whole number hai.

## Hal tak pahuncho

### Example 1: 10 gram ka scale

p = 2, q = 3 aur n = 10 lo. Mixes (1,1), (2,1), (3,1), (1,2) aur (2,2) hain: kul 5. Scale aadha karke 5 gram par sirf (1,1) bachta hai. To jawab 5 − 1 = 4 hai.

**Kyun ye example?** Ek mix, (2,2), ratio dohrata hai, aur dikhta hai ki wo kahan ghatta hai.

### Brute force

p = q = 1 par 5 · 10^17 mixes hain, to unki list banana namumkin hai.

### Optimal

Jawab `Σ μ(d) · F(⌊n / d⌋)` hai, jahan F(m) m gram ke saare mixes ginta hai. Barabar quotients ko group karo. Har block ko `n / j` tak μ ka sum chahiye: `n^(2/3)` tak sieve karo aur baaki `M(x) = 1 - Σ M(x / i)`, i ≥ 2, se lo. F(m) `⌊(a·i + b) / c⌋` ka sum hai. Whole parts nikaalo, phir axes badlo, aur numbers Euclid ke algorithm ki tarah chhote hote jaate hain.

## Code likho

Input padho, `countRatios` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:powder-ratios-within-mass-run]]

Time complexity O(n^(2/3) + √n · log n) hai aur extra space O(n^(2/3)) hai.

Aam galti: F ke andar har x par chalna. Tab saare blocks milkar 10^10 se zyada steps lete hain.

**Möbius gcd hatata hai, aur Euclid triangle ginta hai.**
