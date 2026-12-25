## Samasya

**Alag limits wale do suitcase me gifts daalo taaki khushi sabse zyada ho.**

```text
Input   Output
4 4 4   110
3 50
3 50
2 30
2 30
```

Ek 3 kg wala gift ek suitcase me aur dono 2 kg wale doosre me, kul 110.

## Samasya samjho

- Har gift ki teen choices hain: pehla, doosra, ya peeche.
- Limits alag hain.
- Suitcase poora bharna zaroori nahi.

> **Note:** Ek suitcase ki bachi jagah doosre ke kaam nahi aati.

## Hal tak pahuncho

### Example 1: 6 ka ek bag, 3 ke do bag nahi hota

Limits 3 aur 3 lo, aur 2 kg ke teen gifts, har ek ki khushi 5. 6 kg ke ek bag me teeno aa jaate. Do bags me har ek me ek hi aata hai, to jawab 10.

**Kyun ye example?** Limits jodne me kya galat hai, ye saaf dikhta hai.

### Brute force

Har gift ki teeno choices try karo. 100 gifts ke 3^100 tareeke hain.

### Optimal

`best[a][c]` pehle suitcase me jagah `a` aur doosre me `c` hone par sabse zyada khushi hai. Naya gift value wahi chhodta hai, ya `best[a - w][c] + joy` leta hai, ya `best[a][c - w] + joy`. `a` aur `c` ulte chalao, taaki padhe gaye dono cells pichhle gifts ke hon. Jawab `best[A][C]` hai. Kaam karib 100 × 100 × 100, das lakh steps.

## Code likho

Input padho, `bestPacking` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-suitcases-for-the-trip-hom-run]]

Time complexity O(n · A · C) hai aur extra space O(A · C) hai.

Aam galti: pehle suitcase ko sabse achha bharna aur phir bache se doosra. Best pehla load doosre ko bigaad sakta hai.

**Har bag ka apna dimension, aur har item zyada se zyada ek bag chunta hai.**
