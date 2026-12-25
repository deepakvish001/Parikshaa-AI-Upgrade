## Samasya

**Har safar ke liye wo pehla station nikalo jahan paani 0 se neeche jaata hai, jabki station values badalti rehti hain.**

```text
Input          Output
5 5 10         4
-3 8 -4 -9 2   -1
2 1 5          3
1 4 -2         -1
2 1 5
2 3 3
2 2 0
```

Pehla safar 5, 2, 10, 6 aur phir 0 se neeche jaata hai, to station 4 par girta hai.

## Samasya samjho

- `a[i]` station `i` par paani ka badlaav hai, aur tank me zyada se zyada `C` aata hai.
- Theek 0 litre par haathi zinda hai.
- Ek safar ka agle par koi asar nahi.

> **Note:** Safaron ke beech station values badalti hain, to jawab ek baar taiyaar nahi kar sakte.

## Hal tak pahuncho

### Example 1: ek limit jo nuksaan karti hai

C = 5 aur stations +9, -5, -1 lo. 0 litre se tank me sirf 5 aate hain, phir 0, aur aakhri station use -1 kar deta hai. Limit na hoti to 3 litre bachte.

**Kyun ye example?** Yahi limit seedhe prefix sum ko galat banati hai.

### Brute force

Har safar station station chalo. Ye 750 million steps tak ho sakta hai.

### Optimal

Stations ka block shuru ke paani x ko min(x + s, c) banata hai aur x ≥ need maangta hai. Do blocks isi shape me judte hain: sum jud jaata hai, cap min(cL + sR, cR) hai, aur need max(needL, needR - sL) hai, ya namumkin jab cL bhi needR se kam ho. Segment tree ye rakhta hai. l se jab tak ho sake poore blocks paar karo; jo pehla block paar na ho uske andar station tak utro.

## Code likho

Input padho, `longMarch` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:elephant-water-tank-long-march-run]]

Time complexity O((n + q) log n) hai aur extra space O(n) hai.

Aam galti: Blocks jodte waqt ye check na karna ki left block ka capped paani right block ke liye kaafi hai.

**Jo block ek chhote function me likha ja sake jo compose hota ho, use segment tree rakh sakta hai.**
