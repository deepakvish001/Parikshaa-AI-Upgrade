## Samasya

**Probability nikalo ki random bench na geeli row me ho, na band fan wali column me.**

```text
Input     Output
4 5 2 2   3 10
2 4
1 3
```

Rows 2 aur 4 geeli hain, to rows 1 aur 3 bachti hain. Columns 1 aur 3 band hain, to columns 2, 4 aur 5 bachti hain. Isse 20 me se 2 · 3 = 6 achhi benches, aur 6/20 yaani 3/10.

## Samasya samjho

- Har bench ka chance barabar hai, to jawab achhi benches bata `R * C` hai.
- Achhi bench ko do cheezein ek saath chahiye: sookhi row **aur** chalti column.
- Lists me dohraye numbers ek hi baar ginte hain.

> **Note:** "Not" ko aksar doosri taraf se ginte hain: jo rows geeli nahi, wo saari rows minus geeli rows hain.

## Hal tak pahuncho

### Example 1: ek chhota hall

3 rows aur 4 columns lo, row 1 geeli aur column 2 band. Rows 2 aur 3 sookhi hain, aur columns 1, 3, 4 chalti hain. To 12 me se 2 · 3 = 6 benches achhi, yaani 1/2. 4 geeli benches aur 3 bina fan wali benches jodo to 7 aata hai, par row 1, column 2 wali bench do baar gin li.

**Kyun ye example?** Isse dikhta hai ki do tarah ki kharab benches aapas me overlap karti hain.

### Brute force

Har bench ko dono lists me check karo. 10^6 guna 10^6 ke hall me 10^12 benches hain, bahut slow.

### Optimal

Bench achhi tab hai jab row sookhi ho aur column chalti ho. Dono chunaav ek doosre se azaad hain, to achhi benches (sookhi rows) · (chalti columns) hain. Geeli rows ek set me aur band columns doosre set me daalo, taaki repeat ek baar gine. Phir R · C se divide karke gcd se chhota karo. Dono products ko 64 bit chahiye.

## Code likho

Input padho, `goodBench` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-wet-rows-dead-fans-run]]

Time complexity O(R + C + m + k) hai aur extra space O(R + C) hai.

Aam galti: total me se geeli aur bina fan wali benches ghatana, aur bhoolna ki kuch benches dono hain.

**"Na ye, na wo" ke liye achhi rows aur achhi columns gino aur guna karo.**
