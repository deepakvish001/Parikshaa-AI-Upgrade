## Samasya

**Wo ek column aur threshold dhoondho jisse dono groups ke andar bills ka spread sabse zyada gire.**

```text
Input        Output
2            0 2.500000 9.000000
4 2 1        0 2.500000 2.250000
1.00 30.00
2.00 10.00
3.00 40.00
4.00 20.00
2 2 8 8
4 1 2
1.00
2.00
3.00
4.00
0 6 6 6
```

Column 0 par 2.5 bills 2, 2 ko ek taraf aur 8, 8 ko doosri taraf rakhta hai. Dono groups ka spread 0 hai, isliye fall poora spread hai, yaani 9.

## Samasya samjho

- Jis ghar ki value threshold ke barabar hai, wo left jaata hai.
- Spreads ko unke group ke size se weight milta hai.
- `leaf` ki shart dono sides par hai.

> **Note:** Ye tree ugaane ka ek step hai. Poora tree har group ke andar yahi baat phir se poochta hai.

## Hal tak pahuncho

### Example 1: chaar ghar, ek column

Values 1, 2, 3, 4 aur bills 0, 0, 0, 8. Mean 2 hai aur spread 12. Mean ghatane par: -2, -2, -2, 6. Running sums: -2, -4, -6. Falls: 4 guna (1 + 1/3) bhaag 4 = 1.33, phir 16 guna 1 bhaag 4 = 4, phir 36 guna (1/3 + 1) bhaag 4 = 12. 3.5 wala cut jeetta hai.

**Kyun ye example?** Aakhri cut poora spread hata deta hai, aur 12 wahi spread hai jisse humne shuru kiya tha.

### Brute force

Har cut ke liye dono groups dobara banao. 10,000 ghar aur 10 columns par ye lagbhag ek billion steps hain.

### Optimal

Har column sort karo. Mean ghatane ke baad right ka sum left ke sum ka minus hai, isliye ek running sum S se har fall milta hai: S ka square guna (1/left + 1/right), bhaag n. Jo cuts allowed nahi unhe hatao, phir column aur threshold ke hisaab se pehla sabse achha cut lo.

## Code likho

Input padho, `best_question` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n d log n) hai aur extra space O(n d) hai.

Aam galti: Do barabar values ke beech cut karna. Numbers achhe dikhte hain, par koi threshold wo do groups nahi bana sakta.

**Ek baar sort karo, aur ek running sum har sawaal ko parakh leta hai.**
