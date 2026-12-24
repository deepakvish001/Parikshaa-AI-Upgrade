## Samasya

**lo se hi tak ke gap wale dino par plan ke tickets book karne ke tareeke gino.**

```text
Input    Output
1 2      3
aabbbb
ab
```

1 ya 2 din ke gap ke saath, din 1 ya 2 wale a ke baad din 3 ya 4 wala b aa sakta hai. Allowed jode (1,3), (2,3) aur (2,4) hain, to jawab 3.

## Samasya samjho

- Din badhne chahiye, gap `lo` se `hi` tak.
- Alag dino par wahi letters alag tareeke gine jaate hain.
- Ginti modulo 1000000007 print hoti hai.

> **Note:** Gap limits ke bina ek simple running count kaafi hota; limits ke liye pichhla din jaanna padta hai.

## Hal tak pahuncho

### Example 1: ek fixed gap

`btbt`, plan `bt`, lo = hi = 3 lo. Din 1 wala b din 4 deta hai, jahan t hai: ek tareeka. Din 3 wale b ko din 6 chahiye, jo hai hi nahi. Jawab 1.

**Kyun ye example?** Fixed gap se saaf dikhta hai ki har baad wala din use nahi ho sakta.

### Brute force

Letter dar letter dino ki har choice aazmao. Lambe calendar aur lambe plan par choices bahut zyada hain.

### Optimal

`ways[i]` ko plan ke pehle letters book karne ke tareeke maano jab aakhri din `i` ho. Agle letter wale din `i` ko `i - hi` se `i - lo` tak ke `ways` ka jod milta hai. Purani row ka running total banao, taaki har jod ek subtraction ho. Ye har plan letter ke liye ek baar karo aur aakhri row jodo.

## Code likho

Input padho, `tripWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:travel-plan-spaced-days-run]]

Time complexity O(n · m) hai aur extra space O(n) hai.

Aam galti: window ke sire ek se galat lena, ya do totals ghatane ke baad modulo lena bhool jaana.

**Pichhle dino ki window ka jod do prefix sums ka antar hai.**
