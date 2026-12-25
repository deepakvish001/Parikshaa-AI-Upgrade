## Samasya

**Kholne ka aisa order chuno ki check hui boriyon ka total sabse chhota ho.**

```text
Input   Output
3 2     13
4 1 3
1 2
2 3
```

Gaon 2 akela khulta hai, cost 1. Gaon 3 usse judta hai aur dono check hote hain, 4. Gaon 1 unse judta hai aur saari 8 boriyan check hoti hain. Total 13.

## Samasya samjho

- `weight[i]` har us baar check hota hai jab gaon `i` naye khule gaon ke group me ho.
- Group sirf khule gaon se banta hai. Band gaon raasta tod deta hai.
- Sadkein na hon to jawab bas weights ka jod hai.

> **Note:** Gaon zyada se zyada 17 hain, to khule gaon ka har set store ho sakta hai.

## Hal tak pahuncho

### Example 1: do halke gaon ke beech ek bhaari gaon

Weights 1, 100, 1 ki line lo. Beech wala pehle kholo: 100, phir 101, phir 102, total 303. Dono sire pehle kholo: 1, phir 1, phir 102, total 104.

**Kyun ye example?** Bhaari gaon ko rukna chahiye, kyunki uske group me baad me khulne wala har gaon uska weight dobara bharta hai.

### Brute force

Har order try karo aur har kholne ke baad sadkon par chalo. 17 gaon par karib 3.6 · 10^14 orders hain.

### Optimal

Khule gaon ke ek set ka aakhri step socho. Agar gaon `v` aakhri hai, to us step ka cost set ke andar `v` ke jude group ka total weight hai. Ye pehle ke order par nahi tika. Isliye `best[mask]`, set ke har `v` par sabse chhota `best[mask - v] + group(v)` hai. Set ke groups ek hi baar nikaalo, bit operations se: ek gaon se shuru karo aur khule padosi jodte jao jab tak naya kuch na mile. Us group ke har gaon ko wahi group weight milta hai.

## Code likho

Input padho, `cheapestOpening` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:reopen-snowed-villages-jeep-ro-run]]

Time complexity O(n · 2^n) hai aur extra space O(2^n) hai.

Aam galti: halke gaon pehle kholna, ya sabse sasta agla chunna. Sadkon par gaon kahan hai, ye uske weight jitna hi zaroori hai.

**Jab step ka cost sirf set par tika ho, to tay karo ki aakhri kaun hai.**
