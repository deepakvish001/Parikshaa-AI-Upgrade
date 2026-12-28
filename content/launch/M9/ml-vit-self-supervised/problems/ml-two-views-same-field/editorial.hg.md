## Samasya

**Views ke shuffle kiye batch ka mean contrastive loss aur raw rows ke liye uska gradient nikalo.**

```text
Input     Output
1         0.802079
4 2 1     0.000000 -0.024628
2 3 0 1   0.474626 0.000000
2 0       -0.075940 0.056955
0 1       -0.005911 -0.007881
3 4
-4 3
```

Cosines 0, 0.6 aur -0.8 ke saath view 0 apne saathi ko `0.56` share deta hai, aur uska minus log 0.58 hai; chaaron views ka mean hi likha hua loss hai.

## Samasya samjho

- Saathi sum mein hai, view khud nahi.
- `mate` kisi bhi do rows ko jod sakta hai.
- Gradient ki shape `x` wali hai, rows usi kram mein.

> **Note:** Sabse tez dhakka paas wale anjaan views se aata hai, kyunki unke share bade hain. Chhota temperature ise aur teekha karta hai.

## Hal tak pahuncho

### Example 1: row (3, 4)

Maan lo unit row (0.6, 0.8) ka gradient (1, 0) hai. Row ki disha mein uska hissa 0.6 hai, to 0.6 guna (0.6, 0.8), yaani (0.36, 0.48) ghatao. Bacha (0.64, -0.48). Raw row 5 lambi hai, isliye jawab (0.128, -0.096) hai.

**Kyun ye example?** Jaanch lo: (0.128, -0.096) aur (3, 4) ka dot product 0 hai. Row ko lamba karne se loss kabhi nahi badalta.

### Brute force

Table ke har number ka saare scores tak peecha karo. n guna D numbers mein se har ek saare n views ko chhoota hai, sabse bade size par lagbhag 5 million steps, har ek mein 32 multiplications.

### Optimal

`i` aur `j` ke score ke saath loss share `P[i][j]` se badalta hai, saathi ho to minus 1. Har score do unit rows ka product hai, isliye row `a` ko `P` ki apni row se bhi milta hai aur `P` ke apne column se bhi, aur saathi se do baar. Phir unit length wala kadam: row ki disha ka hissa hatao, length se divide karo.

## Code likho

Input padho, `pull_and_push` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 D) hai aur extra space O(n^2) hai.

Aam galti: Sirf `P` ki row lena. Baaki saare views ke loss mein bhi ye view hai, aur `P` symmetric nahi hai.

**Shares ek baar likho; us table ki row side aur column side hi poora gradient hai.**
