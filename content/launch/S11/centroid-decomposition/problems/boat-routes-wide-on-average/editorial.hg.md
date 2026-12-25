## Samasya

**Aise ghaat pairs gino jinke route ki average width kam se kam T ho.**

```text
Input   Output
4 5     2
1 2 8
2 3 3
3 4 2
```

T = 5 ke saath line par values +3, -2, -3 hain. Sirf routes 1–2 (+3) aur 1–3 (+1) ka sum zero ya zyada hai.

## Samasya samjho

- Average tukdon par hai, lambai par nahi.
- Pairs unordered hain aur dono ghaat alag hain.
- T ke barabar average bhi aaraamdaayak hai.

> **Note:** Average kam se kam T tabhi hai jab (w − T) ka sum kam se kam zero ho.

## Hal tak pahuncho

### Example 1: ek chhota star

Beech ke ghaat ki arms 9, 2 aur 6 chaudi hain aur T = 5, to values +4, -3, +1. Arms ke pairs: 4 − 3 = 1, 4 + 1 = 5, −3 + 1 = −2. Arms +4 aur +1 khud bhi ginte hain, to chaar routes aaraamdaayak hain.

**Kyun ye example?** Chaudi arm patli arm ko bacha sakti hai, to arms jaldi nahi hata sakte.

### Brute force

Har ghaat se chalo: O(n²), 70000 ghaaton par billions of steps.

### Optimal

T ghatane ke baad route aaraamdaayak hai agar sum zero ya zyada ho. Centroid lo: usse guzarne wala har route centroid se do sums a aur b hai jahan a + b ≥ 0. Saare sums sort karo, two pointers se gino, aur har branch ke andar wali ginti ghatao. Centroid hata kar dohrao. Har node O(log n) levels me aata hai.

## Code likho

Input padho, `wideRoutes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:boat-routes-wide-on-average-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: average T se neeche jaate hi walk rok dena; wo phir badh sakta hai.

**Average wali shart ko target ghata kar sum wali shart banao.**
