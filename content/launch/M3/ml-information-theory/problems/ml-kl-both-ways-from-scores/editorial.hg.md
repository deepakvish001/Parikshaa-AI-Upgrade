## Samasya

**Har position ke liye naapo ki do players ki pasand kitni door hai, ek ek baar har player ke shares ko weight bana kar.**

```text
Input      Output
2          499.306852819 0.693147181
2 2        0.462117157 0.462117157
0 0        0.000000000 0.000000000
2 1
1000 0
1 2
1 3
5 5 5
-7 -7 -7
```

Row 1 mein doosra player move 2 lagbhag kabhi nahi chunta, jabki pehla use aadhi baar chunta hai, isliye first lagbhag 499 hai aur second sirf 0.69.

## Samasya samjho

- Rows positions hain aur columns moves, isliye har sum row ke saath chalta hai.
- Row ke andar scores ka farq maayne rakhta hai, unka size nahi.
- Dono faasle 0 ya zyada hain, aur 0 tabhi jab shares ek jaise hon.

> **Note:** Ye KL divergence ki do dishaayein hain. First $q$ ko us cheez ko chhodne ki saza deta hai jo $p$ use karta hai; second $q$ ko wo use karne ki jo $p$ chhod chuka hai.

## Hal tak pahuncho

### Example 1: ek position, do moves

Scores 0, 0 ke saamne 2, 0. Shares 0.5, 0.5 aur 0.881, 0.119 hain, aur unke logarithm -0.693, -0.693 aur -0.127, -2.127. First: 0.5 x (-0.566) + 0.5 x 1.434 = 0.434. Second: 0.881 x 0.566 - 0.119 x 1.434 = 0.328.

**Kyun ye example?** Wahi do players do alag numbers dete hain.

### Brute force

Formulas ko waise hi chalao, 50 digits aur kisi bhi exponent wale numbers se. Ye sahi hai, par har exponential aur logarithm dheema hai, aur scores 80,000 hain.

### Optimal

Har row ka sabse bada score ghatao; shares wahi rehte hain aur koi exponential 1 se upar nahi jaata. Share ka logarithm hai ghata hua score minus row ke sum ka logarithm. Wo sum kam se kam 1 hai, isliye kuch nahi tootta. Jo share 0 ban jaaye wo phir ek finite number par sirf 0 ka weight hai.

## Code likho

Input padho, `two_gaps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n k) hai aur extra space O(n k) hai.

Aam galti: Pehle shares bana lena. Score 1000 overflow karta hai, aur chhota share logarithm lene se pehle hi 0 ban jaata hai.

**Logarithms mein raho, aur exponential sirf weights ke liye lagao.**
