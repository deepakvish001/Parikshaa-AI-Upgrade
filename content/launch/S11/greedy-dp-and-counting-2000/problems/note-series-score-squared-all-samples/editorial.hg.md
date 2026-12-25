## Samasya

**`k` notes ke saare samples par alag series ki ginti ka square jodo.**

```text
Input   Output
3 2     9
7 7 9
```

Teen samples ke score 1, 4 aur 4 hain.

## Samasya samjho

- Ek series ke andar bhi notes alag cheezein hain.
- Sirf sample me alag series ki ginti maayne rakhti hai.
- Jod modulo `1000000007` print hota hai.

> **Note:** Average ka square, square ka average nahi hota: pairs ginne padte hain.

## Hal tak pahuncho

### Example 1: do series ke pairs

Series counts 2 aur 1 lo, `k = 2`, to `n = 3` aur samples 3 hain. Pehli series teeno me hai, doosri 2 me. Dono 2 samples me hain. Jod `3 + 2 + 2·2 = 9`: har series ek baar, aur pair dono order me.

**Kyun ye example?** Isme dono tarah ke term dikhte hain, series khud ke saath aur do alag series.

### Brute force

Saare samples banao. 100000 notes par samples ki ginti me hazaaron digits hain.

### Optimal

`x · x` un series ke ordered pairs `(u, v)` ki ginti hai jo dono maujood hain. `f` notes wali series `C(n,k) − C(n−f,k)` samples me hoti hai. `f` aur `g` notes wali do series dono `C(n,k) − C(n−f,k) − C(n−g,k) + C(n−f−g,k)` samples me hoti hain. Ye sirf `f` aur `g` par depend karta hai. Alag counts ka jod zyada se zyada `n` hai, to wo 450 se kam hain. Counts ke pairs par loop karo aur series pairs ki ginti se guna karo.

## Code likho

Input padho, `totalScore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:note-series-score-squared-all-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: barabar counts par saare `a·a` pairs lena. Series khud ke saath do series ka pair nahi, isliye `a·(a−1)` lo.

**Contribution sirf frequency par depend kare to frequencies par loop karo: wo karib √(2n) se zyada nahi.**
