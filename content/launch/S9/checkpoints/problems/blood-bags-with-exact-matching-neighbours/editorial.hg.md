## Samasya

**Bags ki aisi row banao jisme ek hi group ke theek `m` padosi jode hon.**

```text
Input     Output
8 4 2     1 2 2 2 1 3 1 4
3 3 1 1
```

8 bags aur 2 matches ke liye 6 blocks chahiye. Row 1 2 2 2 1 3 1 4 me group 1 ke teen blocks hain aur group 2 ke bache bags saath baithte hain.

## Samasya samjho

- Har bag use karna hai, har group ki apni ginti ke saath.
- Match ek hi group ke do padosiyon ka joda hai.
- Koi bhi sahi row chalegi.

> **Note:** Block ek group ka sabse lamba lagataar hissa hai. `B` blocks wali row me `n - B` matches hote hain, to kaam theek `B = n - m` blocks banana hai.

## Hal tak pahuncho

### Example 1: ek bada group

Counts 4 aur 1, `m = 2` lo, yaani 3 blocks. Aadha upar round karke 2. Group 1 ko 2 blocks, group 2 ko 1. Jagah 0 aur 2 group 1 ki, jagah 1 group 2 ki. Group 1 ke pehle block me 3 bags: row 1 1 1 2 1 hai.

**Kyun ye example?** Ek group theek limit par hai, to rakhne ka kram matter karta hai.

### Brute force

Har row jagah by jagah try karo. Ye exponential badhta hai aur sirf das bags tak chalta hai.

### Optimal

Har group ko kam se kam ek block chahiye aur wo bags se zyada blocks nahi le sakta. Ek group ke do blocks chipakne nahi chahiye, to wo `ceil(B/2)` se zyada nahi le sakta. Row tabhi banti hai jab `k <= B` ho aur `min(c, ceil(B/2))` ka sum `B` tak pahunche. Extra blocks baanto, sabse bade group se shuru karke pehle even phir odd jagah bharo, aur group ke extra bags uske pehle block me do.

## Code likho

Input padho, `arrange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:blood-bags-with-exact-matching-run]]

Time complexity O(n + k log k) hai aur extra space O(n) hai.

Aam galti: aadhe wali limit bhoolna, ya use neeche round karna.

**Barabar padosiyon ki theek ginti ko blocks ki theek ginti me badlo.**
