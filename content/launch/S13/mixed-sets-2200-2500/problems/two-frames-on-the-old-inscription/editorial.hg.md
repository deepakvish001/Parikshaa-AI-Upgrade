## Samasya

**`s` ke barabar hisson ke wo pairs gino jinme koi letter common nahi hai.**

```text
Input       Output
tananasin   8
```

Saare pairs ke common starts ka sum 9 hai. Sirf jagah 2 aur 4 wale pair ka common start 3 hai jabki doori 2 hai, to ek tareeka zyada hai, aur 8 bachte hain.

## Samasya samjho

- Do frames ek doosre se sat kar rakhe ja sakte hain.
- Wahi text doosri jagahon par ek alag tareeka hai.
- Jawab 32 bits se bada ho sakta hai: 80000 barabar letters 10^13 se zyada tareeke dete hain.

> **Note:** `lcp(i, j)` ka matlab hai `i` se aur `j` se shuru hone wale texts ke common start ki length.

## Hal tak pahuncho

### Example 1: chaar barabar letters

`zzzz` lo. Doori 1 ke teen pairs hain jinke common starts 3, 2, 1 hain, par har baar sirf 1 allowed hai. Doori 2 ke 2 aur 1 hain, dono allowed. Doori 3 ka 1 hai. Sum 3 + 3 + 1 = 7 hai.

**Kyun ye example?** Lagbhag har pair overlap karta hai, isliye correction zaroori hai.

### Brute force

Har do jagah ko letter-dar-letter compare karo. Doori wala chalaak version bhi 3 billion se zyada steps leta hai.

### Optimal

Pair `i < j` se `min(lcp(i, j), j - i)` tareeke milte hain. Pehle suffix array aur stack se saare `lcp` jodo. Phir jo zyada hai use hatao. Doori `d` ke liye un jagahon `x` ke runs dekho jahan `s[x] = s[x + d]`. `r > d` length ke run me 1 + 2 + ... + (r - d) zyada hai. Wo `d` se lamba hai, isliye usme `d` ka ek multiple hota hai. Sirf `d` ke multiples par jao, aur run ko right aur left me `s` aur ulte `s` ke suffix arrays par O(1) queries se naapo. Saari dooriyan milkar n/1 + n/2 + ... = O(n log n) visits leti hain.

## Code likho

Input padho, `framePairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-frames-on-the-old-inscript-run]]

Time complexity O(n log^2 n) hai aur extra space O(n log n) hai.

Aam galti: ek hi run ko uske agle `d` ke multiple par dobara ghatana. Uske badle run ke peeche kood jao.

**Pehle sab kuch gino, phir jo zyada hai use hatao, aur wo sirf lambe runs me hota hai.**
