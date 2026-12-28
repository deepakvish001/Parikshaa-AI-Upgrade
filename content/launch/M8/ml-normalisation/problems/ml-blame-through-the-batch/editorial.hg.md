## Samasya

**Loss ke gradient ko ek aisi layer se wapas le jao jiska mean aur variance khud batch se aata hai.**

```text
Input      Output
2          -0.99493719
2 1 0.01   1.00000000
3.0        0.01522554
1.0        -0.01522554
1.0        0.00000000 0.00000000
2.98       3.00000000 5.00000000
1.0        0.00000000 0.00000000
0.0
1 2 0.01
2.0 -1.0
0.5 0.5
4.0 7.0
3.0 5.0
```

Case 1 mein sirf seedha raasta row 1 ko 3 ke paas gradient deta. Mean aur variance ke raaste lagbhag sab wapas le lete hain, kyunki do rows hamesha -1 aur 1 ke paas hi level hoti hain.

## Samasya samjho

- `grad_y` poore batch ke loss ka hai, isliye sums sums hi rehte hain.
- Ek row ho to `x` ka gradient 0 hai.
- eps root ke andar hai, wapas aate waqt bhi.

> **Note:** Ek column ke gradients ka sum hamesha 0 hota hai: saari rows ko saath hilane se kuch nahi badalta. Kisi bhi backward code ka ye jaldi wala test hai.

## Hal tak pahuncho

### Example 1: rows 0 aur 2, blame 1 aur 0, eps itna chhota ki ginti mein nahi

Mean 1, root 1, z = (-1, 1), gamma 1. Blame ka mean 0.5 hai. Blame guna z ka mean -0.5 hai. Row 1: 1 - 0.5 - (-1)(-0.5) = 0. Row 2: 0 - 0.5 - (1)(-0.5) = 0.

**Kyun ye example?** Do rows sabse chhota batch hai, aur teeno raaste kat-te hue dikhte hain.

### Brute force

Har input ko hilao aur badlaav ko har row se guzaro. Ye har column par N guna N steps hain, 20,000 rows ke liye 400 million.

### Optimal

Maano z par blame g hai. Seedha raasta g ko root se divide karke deta hai. Mean ka raasta g ka column average ghatata hai. Variance ka raasta z guna (g guna z ka column average) ghatata hai. Column par ek hi pass mein dono averages mil jaate hain.

## Code likho

Input padho, `blame` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N · D) hai aur extra space O(N · D) hai.

Aam galti: Mean aur variance ko sthir maan lena. Code chalta hai aur training bhi hilti hai, par galat disha mein.

**Saanjha statistic saari rows se blame jama karta hai aur saari rows ko wapas baantta hai.**
