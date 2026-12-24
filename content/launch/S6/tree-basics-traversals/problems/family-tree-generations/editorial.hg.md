## Samasya

**Family tree me sabse bada peedhi number nikaalo.**

```text
Input               Output
6                   3
11 22 33 44 55 66
```

11 peedhi 1 me akela hai. Uske bachche 22 aur 33 peedhi 2 hain. Unke bachche 44, 55 aur 66 peedhi 3 hain.

## Samasya samjho

- Har number ek insaan hai, aur `-1` yaani wo child nahi hai.
- Peedhiyan upar se 1 se gini jaati hain.
- Jawab neeche jaane wali sabse lambi line ki lambai hai.

> **Note:** Ginti line me logon ki hai, unke beech ke steps ki nahi.

## Hal tak pahuncho

### Example 1: do asamaan sides

`2 7 1 -1 -1 8` lo. Sabse bade 2 ke bachche 7 aur 1 hain. 7 ka koi nahi. 1 ka ek bachcha 8 hai. Sabse lambi line 2, 1, 8 hai, to 3 peedhiyan.

**Kyun ye example?** Dono sides ki lambai alag hai, to jawab lambi wali se aana chahiye.

### Brute force

Har insaan ka peedhi number likho, parent se ek zyada, aur sabse bada lo. Ye O(n) hai aur tree arrays me chahiye.

### Optimal

Har insaan se poochho: tumse shuru hone wali sabse lambi line kitni hai? Bina bachchon wala 1 bolta hai. Warna jawab hai 1 plus dono bachchon me se bada jawab, aur na hone wala bachcha 0 bolta hai. Pehle bachchon ko jawab dena hai, isliye ye postorder me chalta hai.

## Code likho

Input padho, `generations` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:family-tree-generations-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: bade jawab ki jagah dono bachchon ke jawab jod dena. Wo log ginta hai, peedhiyan nahi.

**Node ki height uske lambe child se ek zyada hai.**
