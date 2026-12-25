## Samasya

**Wo diagonal cut dhoondho jiske dono pieces ke strictly andar integer points ki ginti sabse paas ho.**

```text
Input   Output
4       4
0 0
7 0
5 4
0 3
```

Plate ke andar 16 points hain. Dono diagonals ke beech me koi integer point nahi, aur dono unhe 10 aur 6 me baantte hain, to jawab 4 hai.

## Samasya samjho

- Corners counterclockwise aate hain, isliye shoelace sum positive hai.
- Cut aur bahari edges ke points kisi piece ke nahi hote.

> **Note:** Integer corners ke liye `area = inside + boundary / 2 - 1`. Yahi Pick ka formula hai.

## Hal tak pahuncho

### Example 1: square ka ek piece

Square lo jiske corners (0,0), (4,0), (4,4), (0,4) hain. Diagonal se triangle banta hai jiska doubled area 16 aur boundary points 12 hain, to andar (16 - 12) / 2 + 1 = 3 points hain. Poore square me 9 hain, diagonal 3 jalata hai, aur doosre piece ke liye 9 - 3 - 3 = 3 bachte hain.

**Kyun ye example?** Isse dikhta hai ki cut ke points dono pieces se hatane padte hain.

### Brute force

Har cut try karo aur plate ke aas paas ka har integer point check karo. Plate 2 million chaudi ho sakti hai, to points trillions me hain.

### Optimal

Boundary ke saath doubled area aur `gcd(|dx|, |dy|)` ke prefix sums rakho. Corner i se corner j wale piece ke liye `v` = doubled area minus plate edges ke boundary points, plus 1. Pick ke formula se dono pieces ka difference `|v - total inside|` nikalta hai: diagonal ke points cancel ho jaate hain. j badhne par piece badhta hai, to `v` kabhi ghatta nahi. Har i ke liye j ko tab tak badhao jab tak `v` target tak pahunche, aur us j aur usse pehle wale ko check karo. i badhne par j ko peeche nahi jaana padta.

## Code likho

Input padho, `evenCut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:crane-saw-cut-drill-marks-run]]

Time complexity O(n log W) hai aur extra space O(n) hai.

Aam galti: areas ko balance karna. Lambe edges par bahut integer points hote hain, to area aur andar ki ginti alag kahani kehte hain.

**Lattice polygon par point counting ko area aur gcd me badlo, phir monotonicity dhoondho.**
