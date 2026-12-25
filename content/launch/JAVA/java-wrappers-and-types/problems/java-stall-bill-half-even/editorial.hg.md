## Samasya

**Bahut digits wale bill ko kaise baantein aur sahi round karein?**

```text
Input       Output
3           30.00 7.50 0.00
10.00 3 4   0.05 0.02 0.01
0.05 1 2    0.15 0.08 -0.01
0.15 1 2
```

Pehla bill 30.00 ka har ek ko 7.50 deta hai. Agle do mein exact share aadhe paise par khatam hota hai aur even padosi par jaata hai, ek baar neeche aur ek baar upar. Isliye bacha hua ek baar positive aur ek baar negative hai.

## Samasya samjho

- Total exact hai, koi digit nahi khota.
- Tie even aakhri digit par jaata hai.
- Bacha hua negative ho sakta hai.

> **Note:** scale ke bina `divide` tab throw karta hai jab result kabhi khatam nahi hota.

## Hal tak pahuncho

### Example 1: ek tie

0.45 rupaye 2 mein baanto. Exact share 0.225 hai. Ye 0.22 aur 0.23 ke theek beech hai, aur 0.22 even digit par khatam hota hai, to share 0.22 hai. Bacha 0.45 minus 0.44, yaani 0.01.

**Kyun ye example?** isse dikhta hai ki half up aur half even kahan alag hote hain.

### Brute force

Digits arrays mein rakho aur apna guna aur bhaag likho, phir remainder dekh kar round karo. Ye lamba hai aur galti aasaan hai.

### Optimal

Price ko uske text se `BigDecimal` banao aur quantity ko `BigInteger`. Inka product exact hai. `divide` ko scale 2 aur `RoundingMode.HALF_EVEN` ke saath call karo, phir total se `share * people` ghatao. `toPlainString` exponent form se bachata hai.

## Code likho

Input padho, `bill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(t * digits^2) hai aur extra space O(digits) hai.

Aam galti: `double` use karna, ya `HALF_UP` kyunki school wali rounding natural lagti hai.

**Paise ka matlab string se bana BigDecimal aur likha hua rounding mode.**
