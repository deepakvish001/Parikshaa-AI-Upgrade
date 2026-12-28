## Samasya

**Click kiye matches se wo 3 × 3 matrix dhoondho jo tirchhi plate ko seedha kare, aur usse aur points map karo.**

```text
Input            Output
1                0.004060127 -0.000000000 -0.406012705
4 3              -0.001015032 0.010150318 -0.913528586
100 100 0 0      -0.000040601 0.000000000 0.022330699
400 130 200 0    1 100.000000 25.000000
400 160 200 50   0 0.000000 0.000000
100 190 0 50     1 50.000000 25.000000
325 145
700 145
250 145
```

Diagonals ka katne wala point (325, 145) plate ke beech (100, 25) par jaata hai, aur (700, 145) vanishing line ke paar hai.

## Samasya samjho

- `H` aur uska koi bhi multiple points ko ek jaisa map karte hain, isliye size aur sign rule se tay hain.
- Chaar matches par exact fit hota hai; zyada par samjhauta.
- c ka sign batata hai ki point vanishing line ke kis taraf hai.

> **Note:** Rule 2 ka sum plate par doori nahi hai: har galti apne c se multiply hoti hai. Isi se problem linear rehti hai.

## Hal tak pahuncho

### Example 1: ek match, (2, 1) se (3, 5)

Pehla bracket 3c - a hai. c = 2g₇ + g₈ + g₉ aur a = 2g₁ + g₂ + g₃ rakhne par uski row (-2, -1, -1, 0, 0, 0, 6, 3, 3) hai. Doosra 5c - b hai, row (0, 0, 0, -2, -1, -1, 10, 5, 5).

**Kyun ye example?** Isse dikhta hai ki nau unknowns sirf seedhe sum mein aate hain, jabki map khud divide karta hai.

### Brute force

General optimiser se matrices aazmana dheema hai aur galat jagah ruk sakta hai. Yahan ka brute bhi rows hi leta hai, par vector 9 × 9 table ko haath se ghuma kar dhoondhta hai.

### Optimal

Dono taraf rescale karo taaki saare columns ka size milta julta ho. Har match ki do rows jodo aur $A^\top A$ ka sabse chhoti eigenvalue wala eigenvector lo. Ek rescaling ka inverse, G, aur doosri rescaling multiply karo. Size se divide karo, pehle point par sign tay karo, phir pooche gaye points map karo aur negative c wale chhupao.

## Code likho

Input padho, `flatten_plate` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + m) hai aur extra space O(n + m) hai.

Aam galti: Chaar matches par chhoti SVD lena. Usmein 8 rows hain, aur 0 dene wala vector nauva hai.

**Division ko multiply karke hatao, aur homography sabse chhote vector ki problem ban jaati hai.**
