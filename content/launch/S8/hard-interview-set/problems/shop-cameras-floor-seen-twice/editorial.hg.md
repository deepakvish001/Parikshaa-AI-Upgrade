## Samasya

**Floor ka wo area nikalo jo kam se kam do camera rectangles ke andar ho.**

```text
Input     Output
2         4
0 0 4 4
2 1 6 3
```

Sirf x 2 se 4 aur y 1 se 3 wala box dono rectangles me hai, to area 4 hai.

## Samasya samjho

- Kai cameras wali jagah bhi ek hi baar gini jaati hai.
- Edges ka area nahi hota.
- Area 10^18 tak ja sakta hai, to 64 bit lo.

> **Note:** Saare pairs ke overlap jodne se kuch jagah kai baar gini jaati hai. Iski jagah cover hui length naapo.

## Hal tak pahuncho

### Example 1: ek line me teen cameras

Cameras x 0 se 4, 2 se 6 aur 3 se 8 lo, sab y 0 se 1. x 0 se 2 ek camera, 2 se 3 do, 3 se 4 teen, 4 se 6 do, phir ek. Do baar dikhne wala hissa x 2 se 6 hai, area 4.

**Kyun ye example?** Beech ke hisse par teen cameras hain par wo ek hi baar gina jaata hai.

### Brute force

Floor ko har edge par kaato aur har box par cameras gino. Ye lagbhag n^3 kaam hai.

### Optimal

Left aur right edges ko x se sort karo. Do edges ke beech line par tasveer same rehti hai, to do baar cover hui length gune gap jodo. Length ke liye sorted y values par segment tree rakho. Node jaanta hai ki kitne cameras use poora cover karte hain. 2 ya zyada ho to poori length gino. 1 ho to do-baar wali length wo hai jo children ne kam se kam ek baar cover ki. 0 ho to children ki do-baar wali lengths jodo. Counts neeche push nahi hote.

## Code likho

Input padho, `seenTwice` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:shop-cameras-floor-seen-twice-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ek baar covered node par sirf children ki do-baar wali length lena.

**Area wale sawaal me ek axis par sweep karo aur doosri par lengths rakho.**
