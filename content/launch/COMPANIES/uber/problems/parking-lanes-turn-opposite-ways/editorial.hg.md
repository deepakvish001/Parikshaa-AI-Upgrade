## Samasya

**Har ring lane ko k cells, baari-baari ulti directions me, hilao aur grid print karo.**

```text
Input         Output
4 4 2         9 5 1 2
1 2 3 4       13 11 10 3
5 6 7 8       14 7 6 4
9 10 11 12    15 16 12 8
13 14 15 16
```

4 by 4 grid ki bahari ring me 12 cells hain aur wo do jagah clockwise chalti hai. Andar ke chaar cells do jagah ulti taraf chalte hain.

## Samasya samjho

- Ring `t` rows `t..r-1-t` aur columns `t..c-1-t` ka border hai.
- Wo lane tabhi hai jab usme kam se kam 2 rows aur 2 columns hon, to lanes `min(r, c) // 2` hain.
- `k` ring se bahut bada ho sakta hai, isliye use chhota karna zaroori hai.

> **Note:** Bachi hui akeli row ya column apni jagah rehti hai.

## Hal tak pahuncho

### Example 1: ek 2 by 3 yard

Rows 1 2 3 aur 4 5 6 lo, k = 2. Clockwise kram me ring 1 2 3 6 5 4 hai. Do jagah hilane par 5 4 1 2 3 6 milta hai, jo cells ke usi kram me wapas likha jaata hai. To rows 5 4 1 aur 6 3 2 ban jaati hain.

**Kyun ye example?** Isme ek hi ring aur chhota k hai, to har cell haath se check ho sakta hai.

### Brute force

Har ring ko ek-ek cell karke, length se k ka mod jitni baar, hilao. Ek ring me 1196 cells ho sakte hain, to saari rings milakar worst case me lagbhag 70 million single-cell moves lagte hain.

### Optimal

Ring ki positions ko clockwise kram me list me likho. s jagah ka clockwise move place p ki value ko (p + s) mod length par bhejta hai. Odd ring ke liye length minus s lo. Har cell ek hi ring ka hai aur ek baar padha aur ek baar likha jaata hai, to kaam grid ke size jitna hai. Ek waqt par sirf ek ring ki values rakhni padti hain.

## Code likho

Input padho, `turnLanes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parking-lanes-turn-opposite-wa-run]]

Time complexity O(r · c) hai aur extra space O(r + c) hai.

Aam galti: ring ki length me chaaron corners do baar gin lena. Length 2 × (height + width) − 4 hai.

**Ring ko list bana do, phir rotation bas index ka hisaab hai.**
