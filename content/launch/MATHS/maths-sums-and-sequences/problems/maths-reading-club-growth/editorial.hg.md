## Samasya

**Wo pehla din batao jab ek fixed factor se badhta club apna goal poora kare.**

```text
Input    Output
3        3
3 2 20   3
5 1 12   3
1 3 13
```

Pehle club me 3, phir 6, phir 12 naye students aate hain. Totals 3, 9 aur 21 hain, aur 21 pehla total hai jo kam se kam 20 hai.

## Samasya samjho

- `a` din 1 ke naye students hain, aur `r` do padosi dino ke beech ka factor.
- Goal ab tak ke saare members ginta hai, sirf ek din ke naye nahi.
- `r = 1` ho to club roz utna hi badhta hai.

> **Note:** Numbers 10^18 tak jaate hain, isliye bina soche multiply karne par 64 bits overflow hote hain.

## Hal tak pahuncho

### Example 1: teen guna badhne wala club

a = 2, r = 3 aur goal 50 lo. Naye students 2, 6, 18, 54 hain. Totals 2, 8, 26, 80. Din 3 par 26 hai jo abhi kam hai, to jawab din 4 hai.

**Kyun ye example?** Goal do totals ke beech me hai, aur aakhri term pehle ke saare terms ke jod se bada hai.

### Brute force

Din ba din jodo. `r = 1`, `a = 1` aur goal 10^18 ho to 10^18 din lagte hain.

### Optimal

Agar `r = 1` hai to `x` din baad total `a * x` hai, to din `(goal + a - 1) // a` hai. Agar `r ≥ 2` hai to har term pichhle se kam se kam do guna hai, to 61 se kam terms 10^18 paar kar dete hain. Loop chalao, par pehle `term > (goal - total) // r` check karo. Sach ho to agla term bacha hue hisse se bada hai, to wahi din jawab hai aur multiply ki zaroorat nahi.

## Code likho

Input padho, `firstDay` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-reading-club-growth-run]]

Time complexity O(t log goal) hai aur extra space O(1) hai.

Aam galti: pehle multiply karna aur baad me check karna. Product ghoom jaata hai aur total galat ho jaata hai.

**Factor se badhne me kam steps lagte hain, constant se badhne me ek division chahiye.**
