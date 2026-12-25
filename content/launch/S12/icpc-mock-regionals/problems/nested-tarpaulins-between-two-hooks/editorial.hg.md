## Samasya

**Pegs ki sabse lambi list batao jisme har peg agle wale ke triangle ke strictly andar ho.**

```text
Input   Output
5 10    3
5 8
5 2
12 3
3 3
5 4
```

Base ke beech ke upar wale teen pegs ek ke upar ek hain, isliye unke triangles nest hote hain. Baaki do pegs jud nahi sakte.

## Samasya samjho

- Dono hooks fix hain, sirf peg badalta hai.
- Side par pada peg andar nahi hai.
- Barabar pegs kabhi nest nahi karte.

> **Note:** y positive hai, to left hook par chhota angle matlab bada x/y. Right hook par iska matlab bada (L-x)/y hai.

## Hal tak pahuncho

### Example 1: do tirpal jinki ek side line common hai

L = 6 aur pegs (2, 2), (4, 4), (3, 1) lo. Pehle do ka x/y 1 hai, to koi doosre ke andar nahi. Peg (3, 1) ka x/y = 3 aur (L-x)/y = 3 hai, dono (2, 2) ke 1 aur 2 se bade. To sabse lambi nest 2 ki hai.

**Kyun ye example?** Isme wo case dikhta hai jahan ek angle barabar hai, jise sort order me dhyan se rakhna padta hai.

### Brute force

Har jode ko teen turn signs se test karo aur sabse lamba path lo. Ye quadratic hai, 600 million se zyada tests.

### Optimal

Point triangle ke andar theek tab hota hai jab base ke dono angles apex ke angles se chhote hon. To har peg x/y aur (L-x)/y ka joda hai, aur dono me strictly badhti sabse lambi chain chahiye. Pehli value se badhte kram me sort karo, barabari me doosri se ghatte kram me, taaki same pehli value wale chain na banein. Phir doosri value ki longest strictly increasing subsequence binary search se nikalo. Do fractions ko cross multiply karke compare karo, jo 64 bits me aata hai.

## Code likho

Input padho, `longestNest` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:nested-tarpaulins-between-two-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Floating point lagana. Do ratios sirf 10^-18 se alag ho sakte hain aur barabar dikhte hain.

**Base fix ho to triangle do angles hai, aur nesting do keys ki chain.**
