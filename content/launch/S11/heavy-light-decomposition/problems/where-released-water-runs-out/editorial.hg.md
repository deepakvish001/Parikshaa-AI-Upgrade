## Samasya

**Har release ke liye raaste ka wo pehla junction batao jise poora paani nahi milta, jabki sookha poore subtrees ki zaroorat badhata hai.**

```text
Input         Output
6 5           0
1 1 2 2 3     3
3 2 4 1 5 2   3
1 4 6 20      1
1 4 6 9
2 3 5
1 4 6 14
1 3 4 11
```

4 se 6 ke raaste ki zarooratein 1, 2, 3, 4, 2 hain. 9 unit me pehle teen 6 le lete hain, to junction 3 ko kam padta hai.

## Samasya samjho

- `need[i]` junction `i` ki zaroorat hai, aur sookha use hamesha ke liye badhata hai.
- Release kuch nahi badalta. Wo sirf poochta hai ki paani kahan rukega.
- Jo junction aakhri boond tak le le, use poora mila.

> **Note:** Raaste ki disha hai. Dono sire badalne par jawab badal jaata hai.

## Hal tak pahuncho

### Example 1: pehle sookha, phir release

Junctions 1, 2, 3 ek line me lo, sabko 4 chahiye. Junction 2 par 2 ka sookha zarooratein 4, 6, 6 kar deta hai. 3 se 1 tak 11 unit chhodo: junction 3 6 leta hai, 5 bachte hain, aur junction 2 ko 6 chahiye, to jawab 2.

**Kyun ye example?** Isse dikhta hai ki sookha junction 2 ke neeche sab tak pahunchta hai, aur ginti release wale sire se shuru hoti hai.

### Brute force

Raaste par chalkar ek-ek junction ghatao, aur sookha junction-junction jodo. Dono 30000 steps le sakte hain, aur 20000 queries hain.

### Optimal

Tree ko heavy chains me todo aur har heavy child ko parent ke turant baad number do. Tab har subtree ek range hai aur har raasta kuch chain ranges. Range add aur range sum wala Fenwick tree sookha sambhalta hai. Release ke liye ranges safar ke kram me lo aur jab tak poora sum fit ho use w se ghatao. Jo pehli range fit na ho, usme Fenwick tree me descend karke position dhoondho. Neeche jaate waqt wo pehli position dhoondho jahan range ke shuru se sum w paar kare. Upar jaate waqt safar range ke aakhir se shuru ki taraf hota hai, to wo aakhri position dhoondho jiska aakhir tak ka sum w paar kare. Saari zarooratein positive hain, isliye dono search monotone hain.

## Code likho

Input padho, `waterRunsOut` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:where-released-water-runs-out-run]]

Time complexity O((n + q log n) · log n) hai aur extra space O(n) hai.

Aam galti: upar wali range ko uske top junction se naapna.

**Subtree aur path ek hi numbering share kar sakte hain, aur Fenwick tree sum karte hue search bhi kar sakta hai.**
