## Samasya

**Post `s` se wo pehla `r` nikaalo jahan cars ka sum minus sabse bada post `x` tak pahunche, updates ke saath.**

```text
Input       Output
5 4         3
4 2 5 1 3   5
2 1 5       -1
1 3 0
2 1 5
2 4 10
```

Pehli request me posts 1 se 3 se `4 + 2 + 5 - 5 = 6` milta hai, jabki posts 1 se 2 se sirf `2`.

## Samasya samjho

- Type 1 value ko badal deta hai, jodta nahi.
- Reserve visited posts me sabse bada hai, to `r` badhne par badal sakta hai.
- Ek post visit ho to convoy ko 0 cars milti hain.

> **Note:** `y` cars wala post jodne se sum `y` badhta hai aur maximum zyada se zyada `y`, to gain kabhi nahi girta.

## Hal tak pahuncho

### Example 1: reserve khisakta hai

Posts `3, 7, 1`. Ek post ke baad gain 0, do ke baad `10 - 7 = 3`, teen ke baad `11 - 7 = 4`. To `x = 4` ke liye `r = 3`.

**Kyun ye example?** Reserve post 1 se post 2 par jaata hai, phir bhi gain sirf badhta hai.

### Brute force

Har request ke liye `s` se daayein chalo. 30000 posts aur 30000 requests par ye arabon steps hain.

### Optimal

Har segment tree node apne block ka sum aur maximum rakhta hai. `[s, n]` ko cover karne wale blocks par baayein se daayein chalo, ab tak ka sum aur maximum saath rakhte hue. Block ek step me test hota hai: sum judta hai aur maximum bada wala lete hain. Test fail ho to poora block le lo; pass ho to jawab andar hai, neeche utro, pehle left child. Dono hisse `O(log n)` hain.

## Code likho

Input padho, `convoyEnds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:convoy-cars-until-enough-spare-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: sirf block ka apna maximum ghataana aur pehle mil chuka bada post bhool jaana.

**Monotone prefix condition tree par ek hi walk me search ho jaati hai.**
