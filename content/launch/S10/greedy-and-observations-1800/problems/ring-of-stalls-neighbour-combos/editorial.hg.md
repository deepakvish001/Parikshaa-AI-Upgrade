## Samasya

**Ghere me zyada se zyada padosi combos banao.**

```text
Input         Output
4             23
10 12 13 11
```

46 crates se zyada se zyada 23 combos ban sakte hain, aur pairs wahan tak pahunchte hain.

## Samasya samjho

- Ek crate ek hi baar lagta hai.
- Stall n aur stall 1 bhi padosi hain.
- Sirf combos ki ginti poochi hai.

> **Note:** Row me greedy safe hai kyunki sire wale stall ka ek hi padosi hai.

## Hal tak pahuncho

### Example 1: barabar stalls ka triangle

2-2 crates wale teen stalls se 3 combos bante hain, har pair ka ek. Stall 1 se shuru karke pair (1,2) ko dono crates de do to stall 3 akela reh jaata hai aur sirf 2 bante hain. Band karne wale pair ko theek 1 chahiye.

**Kyun ye example?** Isse dikhta hai ki band karne wale pair ke liye na zero sahi hai, na poora.

### Brute force

Har pair ke liye har ginti try karo. Counts billion tak hain, to ye nahi chalega.

### Optimal

Maano pair (n, 1) par t combos hain. Stall 1 aur n se t crates hatao, to ek row bachti hai. Row me pehla stall sirf doosre se jud sakta hai, to us pair ko jitna ho sake do aur aage badho. To `total(t)` ek pass me milta hai. Row ka best value, linear program ki tarah, crate counts me concave hota hai, aur yahan answer hamesha poora number hai. Isliye `total(t)` pehle badhta hai phir girta hai. Binary search se pehla t dhoondho jahan `total(t + 1)`, `total(t)` se bada nahi.

## Code likho

Input padho, `mostCombos` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ring-of-stalls-neighbour-combo-run]]

Time complexity O(n log V), V is the largest count hai aur extra space O(n) hai.

Aam galti: stall 1 se ek baar ghere me chalna aur jo bacha usse band kar dena.

**Ek edge ka andaaza lagakar ghera kaato, phir dekho andaaze ke saath answer kaise badalta hai.**
