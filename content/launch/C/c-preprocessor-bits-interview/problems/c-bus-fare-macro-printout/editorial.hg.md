## Samasya

**Jab macros bare text ki tarah chipakte hain to paanch lines kya print karti hain?**

```text
Input   Output
2 3 4   101 11 3 14 2
```

2, 3 aur 4 ke liye doosri line `2 + 3 * 2 + 3` hai: sirf beech wala hissa guna hota hai, isliye 11 aata hai, 25 nahi.

## Samasya samjho

- Kuch bhi calculate hone se pehle paanchon expressions expand hoti hain.
- Jawab negative ho sakta hai, aur `/` fraction ko zero ki taraf hata deta hai.

> **Note:** macro ko `a + b` ki value kabhi nahi dikhti, sirf uske akshar.

## Hal tak pahuncho

### Example 1: aage 10 wali comparison

`a` 4 aur `b` 30 lo. `10 + BIG(a, b)` ban jaata hai `10 + 4 > 30 ? 4 : 30`. `>` ka left side 14 hai. Wo 30 se bada nahi, isliye value 30 hai. 10 result se gayab ho gaya.

**Kyun ye example?** `?:` `+` aur `>` se kamzor bandhta hai, isliye 10 sawaal mein judta hai, jawab mein nahi.

### Brute force

Har line kaagaz par expand karo aur ek-ek operator ke liye brackets lagao, sabse mazboot pehle. Dheema hai par galat nahi hota, aur exam mein khud ko check karne ka yahi tareeka hai.

### Optimal

Expand karne par lines hain `100 - a + b`, `a + b * a + b`, `a + b / 2`, `a + b * c` aur `(10 + a > b) ? a : b`. Inhe waise hi code karo, kyunki ab C unhe waise hi padhta hai jaise machine ne padha.

## Code likho

Input padho, `printed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: bina dhyan diye brackets wapas laga dena, aur wo print karna jo likhne wala chahta tha.

**Macro text ka badalna hai: pehle expand, phir calculate.**
