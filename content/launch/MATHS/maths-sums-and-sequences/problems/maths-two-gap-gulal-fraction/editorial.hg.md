## Samasya

**a se b tak 2/(k(k+2)) jodo aur total ko reduced fraction me likho.**

```text
Input   Output
4       11 12
1 2     21 20
1 3     23 60
2 3     59 420
4 5
```

Ghar 1 ko 2/3 kg aur ghar 2 ko 2/8 = 1/4 kg milta hai. Dono milakar 11/12 kg.

## Samasya samjho

- Ghar `a` aur ghar `b` dono shamil hain.
- Jawab exact hona chahiye, decimal nahi.
- Upar aur neeche me 1 ke alawa koi common factor na ho.

> **Note:** a, b 5000 tak hain, to denominator 10^15 se neeche rehta hai.

## Hal tak pahuncho

### Example 1: teen lagataar ghar

Ghar 3, 4 aur 5 lo. Ye dete hain 1/3 - 1/5, phir 1/4 - 1/6, phir 1/5 - 1/7. 1/5 cancel ho jaata hai. Bachta hai 1/3 + 1/4 - 1/6 - 1/7 = 23/84.

**Kyun ye example?** Isme dikhta hai ki tukda do ghar baad cancel hota hai, to har sire par do tukde bachte hain.

### Brute force

Fractions ko ek-ek jodo. Ek sawaal 5000 ghar chal sakta hai aur chalti fraction bahut badi ho jaati hai, to 20000 sawaal bahut slow hain.

### Optimal

Har hissa 1/k - 1/(k+2) me tootta hai. a se b tak jodo. Ghar k ka -1/(k+2) wala tukda ghar k+2 ke +1/(k+2) se cancel hota hai. Sirf shuru ke +1/a aur +1/(a+1) aur aakhir ke -1/(b+1) aur -1/(b+2) ko saathi nahi milta. To total 1/a + 1/(a+1) - 1/(b+1) - 1/(b+2) hai. Denominator a(a+1)(b+1)(b+2) lo, phir upar aur neeche ko unke gcd se divide karo.

## Code likho

Input padho, `gulal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-two-gap-gulal-fraction-run]]

Time complexity O(t log b) hai aur extra space O(1) hai.

Aam galti: sochna ki har sire par ek hi tukda bachta hai, jaisa gap 1 me hota hai. Ya sirf 2 se divide karna.

**Telescoping sum me factors ke beech ka gap tay karta hai ki kitne tukde bachenge.**
