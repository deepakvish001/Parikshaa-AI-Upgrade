## Samasya

**Cast kahan lagaayein ki bada product aur fraction dono sahi aayein?**

```text
Input         Output
2             166500 18.50 B
200 37 4500   800 100.00 K
8 8 100
```

Pehle din `37 * 4500` `166500` paise hai aur `3700 / 200` `18.5`; fraction hata kar 10 se divide karne par 1 milta hai, to `B`. Doosre din percent 100 hai, gyarahvan letter, `K`.

## Samasya samjho

- Product `int` ki limit se bahut upar ja sakta hai.
- Percent print ke liye fraction rakhta hai, grade ke liye nahi.

> **Note:** grade fraction hata deta hai, round nahi karta.

## Hal tak pahuncho

### Example 1: boundary se thoda neeche wala din

`made = 1000` aur `wasted = 99` lo. Percent `9.9` hai, `9.90` print hota hai. `(int)9.9` `9` hai, aur `9 / 10` `0`, to grade `A` hai. Pehle round karte to `10` milta aur galat letter `B`.

**Kyun ye example?** `int` mein cast fraction ko kaat deta hai.

### Brute force

Har waste plate par `long long` mein price jodo, aur ghata ghata kar das ke group gino. Sahi hai par ek din mein billion steps tak lag sakte hain.

### Optimal

C operation ka type uske operands se tay karta hai, is se nahi ki result kahan jaayega. `*` se pehle ek operand bada karo, `/` se pehle ek operand `double` karo, aur fraction hatana ho to `int` mein cast karo. Letter phir `'A'` plus ek chhota number hai, wapas `char` mein cast.

## Code likho

Input padho, `waste_percent` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `100 * wasted / made` likh kar `double` mein return karna; fraction tab tak ja chuka hota hai aur product overflow ho sakta hai.

**Cast operation se pehle operand par lagao, baad mein result par nahi.**
