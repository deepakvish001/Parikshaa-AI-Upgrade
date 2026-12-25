## Samasya

**Har room ke liye chataiyon ka wo area nikaalo jo table nahi chhupati.**

```text
Input     Output
1         24
0 0 4 4
2 2 6 6
3 3 5 5
```

Dono chataiyan milkar 28 banati hain, aur usme se 4 table ke neeche hai.

## Samasya samjho

- Coordinates corners hain, to width `x2 - x1` hai, plus one nahi.
- Sirf chhoone wale rectangles koi area share nahi karte.
- Table chataiyon se thodi ya poori alag ho sakti hai.

> **Note:** Do negative sides ka gunaa positive hota hai, isliye pehle har side clamp karo.

## Hal tak pahuncho

### Example 1: do pattiyan aur ek chaukor table

A = (0, 0, 6, 2), B = (0, 1, 6, 3), T = (2, 0, 4, 3). A aur B dono 12 hain aur 6 share karte hain, to 18. Table A se 4, B se 4 aur dono se 2 leti hai, to 6. Dikhta hai: 12.

**Kyun ye example?** Yahan chhe ke chhe terms zero se bade hain.

### Brute force

Har edge coordinate par farsh ko chhote blocks me kaato aur har block check karo. Chalta hai, par likhne me lamba hai.

### Optimal

Rectangles ka saajha hissa sabse bade left side se shuru hota hai aur sabse chhote right side par khatam; y ke liye bhi yahi. Sirf chataiyon me `A + B`, `AB` ko do baar ginta hai, to union `A + B - AB` hai. Is union ka table ke neeche wala hissa `AT` aur `BT` ka union hai: `AT + BT - ABT`. Doosre ko pehle se ghatao. Har area 4·10^18 tak aur A + B 8·10^18 tak jaata hai, jo signed 64 bits me aata hai.

## Code likho

Input padho, `visibleArea` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-mats-on-floor-under-tabl-run]]

Time complexity O(t) hai aur extra space O(t) hai.

Aam galti: table ka poora area ghata dena, ya ABT wapas jodna bhoolna.

**max aur min se overlap, phir aise jodo ghatao ki har tukda ek baar gine.**
