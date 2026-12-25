## Samasya

**Har seedhe run ke liye batao ki convex polygon (deewarein aur andar) ke saath uska koi point common hai ya nahi.**

```text
Input      Output
4 6        YES
0 0        NO
4 0        YES
4 4        NO
0 4        YES
-1 2 5 2   NO
5 0 5 4
1 1 2 2
3 6 6 3
4 4 6 6
5 5 6 6
```

Chhatha run corner se guzarti diagonal line par hai, par uske dono sire corner ke aage hain, to kuch common nahi.

## Samasya samjho

- Corners counter-clockwise hain, to har deewar ke left me andar ka hissa hai.
- Run segment hai, anant line nahi.
- Chhoona bhi gina jaata hai.

> **Note:** Segment aur convex shape ko sirf do cheezein alag rakh sakti hain: segment ki apni line, ya kisi deewar ki line.

## Hal tak pahuncho

### Example 1: side 10 ka square

Corners (0,0), (10,0), (10,10), (0,10) aur run (12,5) se (20,5) lo. Uski line square ko paar karti hai, left deewar se ghus kar right deewar se nikalti hai. Dono sire right deewar ke strictly bahar hain, to run chookta hai.

**Kyun ye example?** Sirf line ka test haan bolta hai, aur deewar ka test use sahi karta hai.

### Brute force

Har run ke liye saare corners aur saari deewarein dekho. Ye 450 million steps hain, bahut slow.

### Optimal

Deewaron ki disha pehle se angle se sorted hai. Line ke normal ke liye binary search dono taraf ka sabse door corner deta hai. Dono ek hi taraf hon to jawab na hai. Warna neeche wale corner se upar wale tak side ki value sirf badhti hai, to ek aur binary search sign badalne ki jagah deta hai; doosri chain par bhi yahi karo. In dono jagah ke aas-paas ki deewarein test karo: run tabhi chookta hai jab kisi ek ke bahar dono sire strictly hon. Extra padosi deewarein corner se ya deewar ke saath guzarti line ko sambhaalti hain, aur extra test kabhi galat miss nahi deta.

## Code likho

Input padho, `cableHits` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cable-run-past-the-cold-enclos-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: Deewar ki line par pade run ko sire check kiye bina hit bol dena.

**Segment aur convex polygon ko alag karne wali line ya to deewar hai ya khud segment.**
