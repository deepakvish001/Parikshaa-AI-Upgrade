## Samasya

**Convex polygon ke wo diagonals gino jo dono taraf kam se kam `K / 2` area chhodte hain.**

```text
Input   Output
4 10    2
0 0
4 0
4 4
0 4
```

Square me sirf do diagonals area baantte hain, aur har aadhe ka area ka do guna 16 hai. Chaaron sides ek taraf kuch nahi chhodti.

## Samasya samjho

- Poore coordinates wale polygon ke area ka do guna poora number hota hai.
- Dono hisson ka jod poora reserve hai.
- Polygon ki side kabhi nahi ginti, kyunki `K` kam se kam 1 hai.

> **Note:** Sab kuch 64-bit poore numbers me rakho; decimals ki zaroorat nahi.

## Hal tak pahuncho

### Example 1: chaar kono wala plot

Khambe (0,0), (6,0), (6,2), (0,4) aur `K = 12` lo. Poore area ka do guna 36 hai. Khambe 0 se 2 wali baad 12 aur 24 ke hisse deti hai, to ginti hai. Khambe 1 se 3 wali bhi 12 aur 24 deti hai. Jawab 2 hai.

**Kyun ye example?** Dono baad theek limit par hain, to strict comparison unhe kho dega.

### Brute force

Har pair ke liye dono areas unke kono se nikaalo. Ye karib `n^3` kaam hai.

### Optimal

`prefix[t]` pehli `t` sides ke cross products ka jod hai, do chakkar tak. `i` se `j` wale hisse ke area ka do guna `prefix[j] - prefix[i] + cross(p[j], p[i])` hai. Polygon convex hai, to `j` aage badhne par ye badhta hai. Isliye sahi `j` wo hain jinka area `K` se `total - K` tak hai: ek block. `i` aage badhe to wahi hissa chhota hota hai, to block ke dono sire sirf aage badhte hain. Har baad dono siron se milti hai, to jod aadha karo.

## Code likho

Input padho, `countFences` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:straight-fence-two-large-parts-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: strict comparisons, area ko pehle hi aadha karna, ya bhoolna ki doosra hissa bhi bada hona chahiye.

**Convex polygon par hissa apne sire ke saath sirf badhta hai, to do pointers uske chakkar laga sakte hain.**
