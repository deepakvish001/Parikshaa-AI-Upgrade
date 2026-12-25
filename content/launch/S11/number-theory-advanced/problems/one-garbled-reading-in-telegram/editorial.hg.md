## Samasya

**Degree-d polynomial ki d + 3 values me se badli hui value dhoondho, agar koi hai.**

```text
Input         Output
2             4 16
1 4 9 20 25
```

`d = 2` me third differences lo. Wo 4 aur -12 hain, zero nahi, to kuch galat hai. Unka ratio ghante 4 par ishara karta hai, aur wahan error 4 hai, to asli value 16 hai.

## Samasya samjho

- Zyada se zyada degree `d` ke polynomial ke order `d + 1` wale saare differences 0 hote hain.
- `d + 3` readings se aise theek do differences milte hain.
- Saara kaam prime 998244353 ke modulo me hai.

> **Note:** Ghante 1 se shuru hone wala order `k = d + 1` ka difference `t` = 0 se `k` tak `(-1)^(k - t) · C(k, t) · y[t + 1]` ka sum hai.

## Hal tak pahuncho

### Example 1: ek line jiski aakhri reading kharab hai

`d = 1` aur readings 3, 5, 7, 12 lo. Second differences `3 - 10 + 7 = 0` aur `5 - 14 + 12 = 3` hain. Pehli window ko error dikhta nahi, doosri ko dikhta hai. To ghanta 4 kharab hai, aur asli value 12 - 3 = 9.

**Kyun ye example?** Kharab reading aakhir me hai, jahan do me se ek number chup rehta hai.

### Brute force

Kharab ghanta guess karo, polynomial dobara banao aur check karo. Ye cubic hai, 80000 ke liye bahut slow.

### Optimal

`k = d + 1` rakho. Ghante `j` ka ek error `e` pehle difference ko `±C(k, j - 1)·e` aur doosre ko `∓C(k, j - 2)·e` se badalta hai. Divide karne par binomials kat kar `second / first = -(j - 1) / (k + 2 - j)` bachta hai. To `j = (second·(d + 3) - first) / (second - first)`. Ye ghanta 1 aur ghanta `d + 3` bhi sahi deta hai. Phir `e` hai `first` bata uska coefficient, ya `j = d + 3` par khud `second`. Dono zero matlab koi badlaav nahi.

## Code likho

Input padho, `findGarbled` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:one-garbled-reading-in-telegra-run]]

Time complexity O(d) hai aur extra space O(d) hai.

Aam galti: pehli `d + 1` readings par bharosa karna. Kharab reading unme bhi ho sakti hai.

**Jo zeros aane chahiye the aur nahi aaye, wo error ki jagah aur size dono bata dete hain.**
