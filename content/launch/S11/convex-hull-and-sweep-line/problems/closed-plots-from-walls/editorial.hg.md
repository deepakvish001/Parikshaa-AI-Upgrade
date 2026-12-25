## Samasya

**Zameen ke wo tukde gino jinhe deewarein poori tarah band karti hain.**

```text
Input      Output
6          3
0 0 10 0
0 3 10 3
1 -1 1 4
4 -1 4 4
7 -1 7 4
9 -1 9 4
```

Lambi deewaron ko chaar cross deewarein kaatti hain. 8 meeting points, 6 walls aur 1 group milte hain, to 8 - 6 + 1 = 3.

## Samasya samjho

- Plot wo region hai jahan se bina deewar paar kiye nikal nahi sakte.
- Bahar nikle sire kuch nahi jodte.
- Sire par chhoone wali deewarein bhi milti hain.

> **Note:** Ek disha ki deewarein kabhi nahi chhooti, to har meeting ek east-west aur ek north-south deewar ki hai.

## Hal tak pahuncho

### Example 1: ek square

Square me 4 deewarein, 4 corners aur 1 group hai: 4 - 4 + 1 = 1 plot. Door ek doosra square jodo: 8 - 8 + 2 = 2.

**Kyun ye example?** Deewarein connected na hon to groups ki ginti zaroori ho jaati hai.

### Brute force

Deewarein grid par banao aur flood fill karo. Das crore tak ke coordinates me grid banana namumkin hai.

### Optimal

Meeting points aur khule sire graph ke points maano. Euler formula se plots = meetings - walls + groups. Union find me groups, walls minus successful unions hai, to jawab meetings minus unions hai. x me sweep karo. East-west deewarein height wale ordered set me aati aur jaati hain. North-south deewar apni range ki active deewaron ki ginti meetings me jodti hai, pehli se judti hai, aur phir aakhri tak padosiyon ko jodti hai. Un padosi jodon ka set rakho jinka juda hona pakka nahi, aur jodne ke baad unhe hata do. Nayi ya hati deewar sirf thode se aise jode banati hai, to poora kaam O(n log n) hai.

## Code likho

Input padho, `closedPlots` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:closed-plots-from-walls-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: har mili deewar ko ek-ek karke jodna, groups bhoolna, ya deewar ko uske east sire par walls handle karne se pehle band karna.

**Faces Euler se gino; unhe trace mat karo.**
