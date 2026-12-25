## Samasya

**Har jagah X ke liye us line ki sabse badi height batao jiske neeche koi post nahi.**

```text
Input   Output
4 2     2.500000000
0 4     2.000000000
2 1
6 3
4 8
1 4
```

Lower chain ke corners (0, 4), (2, 1) aur (6, 3) hain. X = 1 pehle edge par height 2.5 par hai, aur X = 4 doosre edge par height 2 par.

## Samasya samjho

- Naala wo line hai jis par ya jiske upar saare posts hain.
- Har request apni line chunti hai, isliye requests alag-alag hain.
- `X` sabse left aur right post ke beech hai, to height finite hai.

> **Note:** Range ke sire par jawab us x ka sabse neeche wala post hai.

## Hal tak pahuncho

### Example 1: ek ooncha post jiska koi asar nahi

Posts (0, 0), (5, 20), (10, 10), request X = 4. (0, 0) aur (10, 10) se jaane wali line ki X = 4 par height 4 hai, aur post (5, 20) usse bahut upar hai. Joda (0, 0) aur (5, 20) 16 tak ki chhoot deta, par chhoti limit jeetti hai.

**Kyun ye example?** Isse dikhta hai ki kai jode limit dete hain aur sirf sabse neeche wali chalti hai.

### Brute force

Har request ke liye X ke dono taraf ke posts ka har joda try karo. 20000 posts aur 20000 requests par ye namumkin hai.

### Optimal

Jo line do posts ke neeche hai wo unke segment ke bhi neeche hai, to X ke upar har segment ek limit hai. Sabse neeche wali limit lower convex hull par milti hai, aur us hull edge wali line khud allowed hai, isliye hull ki height hi jawab hai. x phir y se sort karo, har x ka sirf pehla post rakho, aur chain banao; jab tak turn strictly left na ho tab tak pop karo. Request ke liye binary search se wo aakhri corner lo jiska x X se bada nahi, aur agle corner ki taraf interpolate karo.

## Code likho

Input padho, `drainHeights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:highest-drain-under-posts-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: same x wala ooncha post rakh lena, ya sirf X ke paas wale posts use karna.

**Points ke neeche sabse achhi line unke lower hull se padhi jaati hai.**
