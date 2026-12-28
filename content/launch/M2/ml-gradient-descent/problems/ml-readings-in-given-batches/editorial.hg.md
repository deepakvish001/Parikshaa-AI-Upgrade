## Samasya

**Linear model ko diye gaye kram mein batch dar batch train karo, aur har epoch ke baad saari rows ka loss batao.**

```text
Input         Output
1             0.048520833 0.032848311 1.412525000 0.579275000
3 1 2 0.1 2   1.282592593 0.280732510 1.108888889 0.480000000
2 3
1 2
2 3
3 5
0 1 2
2 1 0
```

Size 2 ek epoch mein do updates karta hai aur loss 0.033 par rukta hai, jabki size 3 sirf ek karta hai aur 0.281 par rukta hai.

## Samasya samjho

- `orders` ki har row ek epoch ki hai aur usme har row ek baar aati hai.
- Chhote aakhri batch ka mean uski apni rows par liya jaata hai.
- Losses epoch ke ant ke hain, batches ke nahi.

> **Note:** Size 1 stochastic descent hai aur size n full-batch descent. Ek hi function dono chhor sambhaal leta hai.

## Hal tak pahuncho

### Example 1: rows (1, 2) aur (2, 3), size 1, rate 0.1

Zero se, row (1, 2) ka miss -2 hai: w = 0.2, b = 0.2. Row (2, 3) ka miss ab 0.6 - 3 = -2.4 hai: w = 0.2 + 0.48 = 0.68, b = 0.44. Ek hi batch mein dono rows w = 0.4, b = 0.25 deti.

**Kyun ye example?** Doosri row un weights ko dekhti hai jinhe pehli row badal chuki hai.

### Brute force

Kram par row dar row chalo, features par loops ke saath. 40,000 row visits aur 20 features par ye lagbhag 1.6 million chhote steps hain, aur losses ke liye utne hi aur.

### Optimal

Har epoch mein uske kram ke slices lo. Ek product se slice ke misses milte hain; unse `w` ka slope, `miss @ X[pick]` bata slice ki length, aur `b` ka slope, yani mean miss, milta hai. Dono purani values use karte hain. Aakhri slice ke baad saari rows par ek product loss deta hai.

## Code likho

Input padho, `train_in_batches` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(E · n · d) hai aur extra space O(n + d) hai.

Aam galti: Aakhri batch mein `size` se divide karna. 5 rows aur size 4 ho to aakhri row ka asar sirf ek chauthai reh jaata.

**Jitni rows sach mein haath mein hain unhi ka mean lo, aur loss epoch khatam hone par naapo.**
