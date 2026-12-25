## Samasya

**Har block me wo transformers gino jinki rating block ki har rating ko divide karti hai.**

```text
Input          Output
6 4            2
4 8 4 12 6 9   1
1 4            0
1 2            0
2 5
5 6
```

Block 1 se 4 me ratings 4, 8, 4, 12 hain. Dono 4 sabko divide karte hain.

## Samasya samjho

- Jo rating block ki sab ratings ko divide kare, wo unke gcd se badi nahi ho sakti.
- Do jagah wali same rating do baar gini jaati hai.

> **Note:** Block ki sabse chhoti rating hamesha base transformer nahi hoti.

## Hal tak pahuncho

### Example 1: ek block jisme gcd khud maujood nahi

9, 6, 12 lo. Gcd 3 hai aur koi rating 3 nahi, to ginti 0. 3, 6, 3 me gcd 3 hai aur wo do baar aata hai.

**Kyun ye example?** Isme zero ginti bhi dikhti hai aur repeat hone wala base bhi.

### Brute force

Har query me block ka gcd nikaalo aur match gino. Lambe blocks par ye karib 900 million steps hai.

### Optimal

Base rating har rating ko divide karti hai, isliye unke gcd `g` ko bhi. Gcd bhi base rating ko divide karta hai, kyunki wo har rating ko divide karta hai. To dono barabar hain. `g` sparse table ke do overlapping blocks se padho. Gcd me overlap se nuksaan nahi, par ginti me hai. Isliye har rating ki positions ki sorted list rakho aur `l` aur `r` ke beech wali positions do binary search se gino.

## Code likho

Input padho, `baseCount` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:meters-that-measure-every-read-run]]

Time complexity O((n + q) log n) hai aur extra space O(n log n) hai.

Aam galti: table me ginti rakhna aur do blocks ki ginti jodna. Tab overlap do baar gina jaata hai.

**Gcd overlap seh leta hai, ginti nahi.**
