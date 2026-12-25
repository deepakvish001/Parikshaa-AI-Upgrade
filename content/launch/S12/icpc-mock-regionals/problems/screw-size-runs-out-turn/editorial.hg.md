## Samasya

**Size 1 ki har finishing position ka chance nikaalo.**

```text
Input   Output
2       665496236 332748118
1 2
```

Size 1 ke paas teen me se ek screw hai, to wo aakhri screw 1/3 chance se hota hai.

## Samasya samjho

- Screws ke saare kram barabar chance wale hain.
- Size tab khatam hota hai jab uska aakhri screw nikalta hai.
- Size 1 ki position 1 plus usse pehle khatam hue sizes ki ginti hai.

> **Note:** "Size i, size 1 se pehle khatam" wale events independent nahi: sab size 1 ke screws share karte hain.

## Hal tak pahuncho

### Example 1: teen barabar sizes

2, 2, 2 screws lo. Symmetry se har position ka chance 1/3 hai. Ek doosre size wala group 2/4 deta hai, aur aise do hain: 1. Dono wala group 2/6 deta hai. Theek zero ke liye: 1 - 1 + 1/3 = 1/3.

**Kyun ye example?** Teeno group sizes wala alternating sum yahan aasani se check hota hai.

### Brute force

Bache screws ke har vector par process chalao; ye counts ke product jitna badhta hai.

### Optimal

Doosre sizes ke group `T` ke liye, size 1 poore `T` ke baad tabhi khatam hota hai jab `T` aur size 1 me aakhri screw size 1 ka ho: chance `c1 / (c1 + s)`, jahan `s`, `T` ka total hai. `G(j)` = `j` sizes ke saare groups ka sum. Chance sirf total par depend karta hai, to 0/1 knapsack se groups ko size aur total se gino. Theek `t` pehle wale sizes ka case `G(j)` me `C(t, j)` baar gina jaata hai. Ise ulta karne par `E(r) = Σ (-1)^(j-r) · C(j, r) · G(j)`. `k` ka jawab `E(k - 1)` hai.

## Code likho

Input padho, `runOutChances` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:screw-size-runs-out-turn-run]]

Time complexity O(m² · S), S is the total number of screws hai aur extra space O(m · S) hai.

Aam galti: binomials ke bina `G(r) - G(r+1)` lagana, ya har size ke chances guna karna.

**"Poore T ke baad" aasaan hai; "theek r pehle" usse inclusion-exclusion se aata hai.**
