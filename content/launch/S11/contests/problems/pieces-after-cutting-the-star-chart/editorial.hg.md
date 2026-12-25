## Samasya

**Horizontal aur vertical cuts ke baad bache tukde gino.**

```text
Input         Output
5             2
1 3 9 3
2 6 10 6
4 1 4 8
7 2 7 9
12 11 14 11
```

Pehle sample me do horizontal aur do vertical cuts ek band rectangle banate hain, to 2 tukde hain.

## Samasya samjho

- Tukda tabhi girta hai jab cuts loop band karein.
- Cross karne wale cuts ek group me hote hain.
- Bahari tukda bhi ginte hain.

> **Note:** Alag coordinates ka matlab cuts sirf cross karke milte hain.

## Hal tak pahuncho

### Example 1: ek akela square

Chaar cuts, chaar crossings, ek group: `4 − 4 + 1 + 1 = 2`.

**Kyun ye example?** Ye sabse chhote loop par formula jaanchta hai.

### Brute force

Har do cuts jaancho aur groups milao. Ye 450 million jode hain.

### Optimal

Drawing me `2n + I` dots aur `n + 2I` lines hain, jahan `I` crossings ki ginti hai. `C` groups ho to Euler formula `I − n + C + 1` regions deta hai. `x` par sweep karo. Horizontal cuts ki heights par segment tree rakhta hai ki kaun active hai. Vertical cut apni height range me jaata hai, active ginti `I` me jodta hai aur groups milata hai. Jab kisi node ke saare active cuts ek group me hon, to node use yaad rakhta hai, aur visit wahin ek join ke saath ruk jaati hai. Updates zyada se zyada `log n` aise node todte hain, to kul kaam lagbhag linear rehta hai.

## Code likho

Input padho, `countPieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pieces-after-cutting-the-star-run]]

Time complexity O(n log² n) hai aur extra space O(n) hai.

Aam galti: ek connected drawing wala formula lagana, ya node ko bina dekhe jodna ki dono halves me wahi group hai.

**Drawing ke regions ke liye bas crossings aur components chahiye.**
