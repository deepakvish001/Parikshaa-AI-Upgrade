## Samasya

**Har row ke liye batao ki wo apni prediction ko kitna kheenchti hai, aur row hata dein to line usse kitna chookti hai.**

```text
Input     Output
1         0.833333333 0.333333333 0.833333333
3 1       -12.000000000 6.000000000 -12.000000000
-1 10.0
0 16.0
1 10.0
```

Poori line 12 par sapaat hai, leftovers -2, 4 aur -2 hain. Pulls 5/6, 1/3 aur 5/6 hain, aur 1 minus pull se divide karne par -12, 6 aur -12 milte hain.

## Samasya samjho

- Pull sirf features par nirbhar hai, rents par kabhi nahi.
- Ek case ke saare pulls ka jod `d + 1` hota hai.
- Pull 1 ka matlab hai ki line us row se guzregi, rent chahe jo ho.

> **Note:** Chhota leftover aur bada pull saath mein ho to ye chetavni hai. Row achhi samjhai hui isliye lagti hai kyunki samjhaane wali line usne khud banayi.

## Hal tak pahuncho

### Example 1: paanch flats aur ek average

Koi feature na ho to prediction average hai. Rents 10, 20, 30, 40, 50 mein har row ka pull 1/5 hai. Aakhri ka leftover 50 - 30 = 20 hai, aur 20 / (1 - 1/5) = 25. Uske bina average 25 hai, aur 50 - 25 = 25 hi aata hai.

**Kyun ye example?** Average sabse aasaan fit hai, aur dono tareeke man mein jaanche ja sakte hain.

### Brute force

Har row hatakar dobara fit karo. 12,000 rows par ye 12,000 fits hain, har ek 12,000 rows par, yaani lagbhag 144 million rows padhna, limit se kai guna.

### Optimal

Ones ka column jodo aur patla QR lo. `Q` ki har row ke squares ka jod uska pull hai. Leftover hai rent minus `Q` guna (`Q` palta hua, guna rents). Har leftover ko 1 minus uske pull se divide karo, siwaay jahan pull 1 hai.

## Code likho

Input padho, `pull_and_miss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n * d^2) hai aur extra space O(n * d) hai.

Aam galti: Sirf diagonal padhne ke liye poori `n` by `n` matrix banana. 12,000 rows par use ek gigabyte se zyada chahiye.

**Ek hi fit har leave-one-out galti jaanti hai; pull use kholne ki chaabi hai.**
