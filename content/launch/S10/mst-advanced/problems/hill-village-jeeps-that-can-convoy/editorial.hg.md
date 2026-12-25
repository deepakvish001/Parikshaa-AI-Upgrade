## Samasya

**Wo pairs gino jinki taakat ka sum unhe jodne wali sabse chhoti chadhai se kam nahi.**

```text
Input       Output
5 4         3
3 1 4 0 2
1 2 4
2 3 6
3 4 2
4 5 9
```

Pairs 1-2, 1-3 aur 3-4 shart poori karte hain. Pair 2-3 me ek kam hai, aur gaon 5 bahut khadi sadak se kata hai. Jawab 3 hai.

## Samasya samjho

- Har pair ka ek zaroori number hai: saare routes me sabse khadi sadak ka minimum.
- Wo number minimum spanning forest se tay hota hai.
- Jo pairs jude hi nahi, wo nahi gine jaate.

> **Note:** Raaste ke gaon ki jeepein taakat nahi jodti.

## Hal tak pahuncho

### Example 1: do chhote groups aur ek pul

Gaon 1, 2 aur gaon 3, 4 ko chadhai 1 se jodo, taakat 5, 0, 3, 0 rakho, aur 2 aur 3 ke beech chadhai 8 ka pul. Groups ke andar 1-2 aur 3-4 milte hain. Pul ke paar sirf 1-3 ka sum 8 hai. Jawab 3.

**Kyun ye example?** Pul chaar pairs ko ek hi zaroorat deta hai, aur sirf taakatwar jeepein use paar karti hain.

### Brute force

Har pair ke liye map par search karo. 2 * 10^8 pairs hain, to ye namumkin hai.

### Optimal

Sadkein sort karo aur disjoint set se groups merge karo. Jab `w` chadhai ki sadak do groups jodti hai, to har cross pair ko theek `w` chahiye. Chhote group ke har gaon `x` ke liye bade group me `w - a[x]` ya zyada taakat wale gaon gino. Ek gaon chhote group me zyada se zyada 15 baar aata hai, to aisi gintiyan kam hain. Groups merge order ke tukde hain, to gintiyon ko zaroori taakat se sort karo aur taakatwar gaon daalte hue Fenwick tree se jawab nikaalo.

## Code likho

Input padho, `convoyPairs` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hill-village-jeeps-that-can-co-run]]

Time complexity O(n log^2 n + m log m) hai aur extra space O(n log n + m) hai.

Aam galti: do sabse taakatwar jeepon se poore merge ka faisla karna. Har pair ka apna sum hai.

**Har pair ko us merge par gino jahan wo pehli baar judta hai.**
