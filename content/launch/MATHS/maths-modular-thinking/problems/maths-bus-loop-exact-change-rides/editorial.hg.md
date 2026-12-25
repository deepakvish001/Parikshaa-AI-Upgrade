## Samasya

**Wo circular rides gino jinka total badlav `k` se divisible ho.**

```text
Input      Output
4 5        2
3 2 -1 4
```

Sample 1 me `k = 5` hai aur do rounds ke running totals har start se compare hote hain. Sirf (start 0, length 2) aur (start 1, length 3) match karte hain, aur total 8 wala poora round unme nahi.

## Samasya samjho

- Ride start aur length se banti hai, to do starts se gine gaye same stretches do rides hain.
- Length zyada se zyada `n` hai: ride do baar ghoomti nahi.
- `-10`, 5 se divisible hai, aur 0 bhi.

> **Note:** Yahan remainder hamesha `0` se `k - 1` tak liya jaata hai, negative totals ke liye bhi. C++, Java, C aur JavaScript me `-2 % 5`, `-2` deta hai, to `k` jodo aur phir remainder lo.

## Hal tak pahuncho

### Example 1: teen ka loop

`k = 4` aur changes 1, 3, -4 lo. Start 0 se totals 1, 4, 0, to length 2 aur 3 gine jaate hain. Start 1 se 3, -1, 0, sirf length 3. Start 2 se -4, -3, 0, length 1 aur 3. Kul 5 rides.

**Kyun ye example?** Loop ka total 0 hai, to poora round har start ke liye gina jaata hai.

### Brute force

Har start se `n` stretches tak chalo. 100000 stretches me 10^10 steps.

### Optimal

Loop do baar likho aur `P[j]` pehle `j` entries ka sum mod `k` rakho. `s` se `L` length wali ride ka total `P[s+L] - P[s]` hai, jo `k` se tabhi divisible hai jab dono remainders barabar hon. To har `s` ke liye positions `s+1..s+n` me remainder `P[s]` wale gino. Is window ki ginti ek map me rakho: `s` badhne par ek position hatti hai aur ek judti hai.

## Code likho

Input padho, `countRides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-bus-loop-exact-change-ri-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: ye bhoolna ki negative remainder aur uska positive saathi ek hi class hain.

**n lambai ka circle, 2n lambai ki line par n ki window hai.**
