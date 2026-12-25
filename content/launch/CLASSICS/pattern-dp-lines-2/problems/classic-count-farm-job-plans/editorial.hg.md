## Samasya

**Un job sets ko gino jo g workers me aa jayein aur kam se kam p kamayein.**

```text
Input   Output
3 5 3   4
2 3 2
2 3 1
```

Chaar sets 5 workers ke andar 3 hazaar tak pahunchte hain. Akele kaam 1 aur 3 kam kamate hain, aur teeno ko saath 7 workers chahiye.

## Samasya samjho

- Har kaam zyada se zyada ek baar lagta hai.
- Workers ki upar ki limit hai, aur kamai ki neeche ki.
- Khaali set tabhi valid plan hai jab `p` 0 ho.

> **Note:** Sets 2^100 tak ho sakte hain, isliye ginti `1000000007` se modulo li jaati hai.

## Hal tak pahuncho

### Example 1: do barabar kaam

g = 4, p = 3 lo, aur do kaam jinko 2 workers chahiye aur 2 kamate hain. Shuru me (0, 0) par ek plan. Kaam 1 ke baad (2, 2) par bhi ek. Kaam 2 ke baad (2, 2) par do aur (4, 3) par ek, kyunki 4 ko 3 par cap kiya. Jawab 1.

**Kyun ye example?** Isse cap dikhta hai: asli kamai 4 ko 3 rakha gaya.

### Brute force

Kaamon ke saare sets aazmao aur dono totals jaancho. 100 kaamon ke 2^100 sets hain, isliye ye sirf chhote input test karne ke kaam ka hai.

### Optimal

Ye do size wala knapsack hai. `ways[w][q]` un sets ko gine jo `w` workers lagate hain aur `q` kamate hain, jahan `q` ko `p` par cap karte hain, kyunki `p` se upar ki har raashi ek jaise pass hoti hai. Har kaam ke liye `ways[w - need][q]` ko `ways[w][min(p, q + earn)]` me jodo, `w` bade se chhota lete hue. Saare `w` par `ways[w][p]` jodo.

## Code likho

Input padho, `countPlans` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-count-farm-job-plans-run]]

Time complexity O(n · g · p) hai aur extra space O(g · p) hai.

Aam galti: `w` ko upar chalana, jisse ek kaam baar baar lagta hai, ya `p` se upar ki kamai ko cap karne ke bajay chhod dena.

**Jab sirf target tak pahunchna maayne rakhta ho, to state ko target par cap karo.**
