## Samasya

**Haan ya na wale sawaalon se chhupa number dhoondho jab ek jawab galat ho sakta hai.**

```text
Input    Output
2        7
10 7 0   1
1 1 0
```

Sample 1 ke pehle dabbe me har jawab sach hai, to 1 se 10 ki range aadhi karte karte 7 milta hai.

## Samasya samjho

- Galat jawab kisi bhi sawaal par aa sakta hai, ya kabhi nahi.
- Limit har halving par lagbhag do sawaal ki hai, teen ki nahi.
- `x` aur `w` sirf diye hue code ke liye hain.

> **Note:** Do same jawab dono galat nahi ho sakte, kyunki poore dabbe me sirf ek jawab galat ho sakta hai.

## Hal tak pahuncho

### Example 1: doosre step par jhooth

`n = 8`, `x = 6`, teesra sawaal galat lo. 4 ke baare me do baar poochho: nahi, nahi, to range 5 se 8. 6 ke baare me poochho: pehla jawab jhootha nahi, doosra haan. Teesra sawaal haan kehta hai, to range 5 se 6. Ab 5 ke baare me ek sawaal kaafi: nahi, to number 6 hai.

**Kyun ye example?** Isse wahi ek pal dikhta hai jahan extra sawaal kharch hota hai.

### Brute force

Binary search me har sawaal teen baar poochho aur majority lo. Hamesha sahi hai, par lagbhag `3t` sawaal lagte hain, limit se zyada.

### Optimal

Number par binary search karo. Jab tak jhooth na dikhe, har sawaal do baar poochho. Jawab mile to sach hain, range aadhi karo. Alag hon to unme se ek jhooth hai. Teesri baar poochho: wo jawab sach hai. Machine apna jhooth kharch kar chuki, to aage har step ko ek sawaal chahiye. Zyada se zyada `t` steps me do sawaal aur sirf ek extra, yaani kul `2t + 1`.

## Code likho

Input padho, `findBatch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:old-pharmacy-machine-batch-num-run]]

Time complexity O(log n) per box hai aur extra space O(1) hai.

Aam galti: har step par teen baar poochhna. Safe hai par bade `n` par limit tootti hai.

**Ek akela jhooth dohra kar pakda ja sakta hai, aur pakde jaane ke baad sab par bharosa karo.**
